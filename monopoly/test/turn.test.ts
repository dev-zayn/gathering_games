import { afterEach, describe, expect, test } from 'bun:test'
import { AFTER_MS, DECIDE_MS, ROLL_MS } from '@engine/games/monopoly/rules'
import { act, cashOf, dice, fairDice, kinds, put, refusal, ringOf, since, table, tick, viewOf } from './helpers'

afterEach(fairDice)

describe('the roll', () => {
  test('moves clockwise and opens the choice on an unowned deed', () => {
    const s = table(['a', 'b'])
    dice(1, 2)
    const t = act(s, 'a', { type: 'roll' })
    expect(t.p.a?.at).toBe(3)
    expect(t.step).toBe('decide')
    expect(t.offer).toBe(3)
    expect(kinds(s, t)).toEqual(['roll', 'move', 'offerBuy'])
    expect(viewOf(t, 'a').can.buy).toBe(true)
    expect(viewOf(t, 'b').can.buy).toBe(false)
    expect(ringOf(t, 'a')).toContain('تشتري')
    expect(ringOf(t, 'b')).toBeNull()
  })

  test('only its player may roll, and only once', () => {
    let s = table(['a', 'b'])
    expect(refusal(s, 'b', { type: 'roll' })).toBe('مو دورك')
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    expect(refusal(s, 'a', { type: 'roll' })).toBe('قرّر على الطابو أول')
    s = act(s, 'a', { type: 'buy' })
    expect(refusal(s, 'a', { type: 'roll' })).toBe('رميت خلاص، خلّص دورك')
  })

  test('doubles finish the move and roll again', () => {
    let s = table(['a', 'b'])
    dice(5, 5)
    s = act(s, 'a', { type: 'roll' })
    expect(s.p.a?.at).toBe(10)
    expect(s.step).toBe('roll')
    expect(s.turn).toBe('a')
    expect(s.streak).toBe(1)
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    expect(s.p.a?.at).toBe(13)
    expect(s.streak).toBe(0)
    s = act(s, 'a', { type: 'decline' })
    expect(s.back).toBe('after')
  })

  test('doubles onto a deed: buying it still leaves the second roll', () => {
    let s = table(['a', 'b'])
    put(s, 'a', 1)
    dice(1, 1)
    s = act(s, 'a', { type: 'roll' }) // 3: a deed
    expect(s.step).toBe('decide')
    s = act(s, 'a', { type: 'buy' })
    expect(s.step).toBe('roll')
    expect(s.turn).toBe('a')
  })

  test('the third double goes straight to jail instead of moving, and the turn ends', () => {
    let s = table(['a', 'b'])
    dice(5, 5, 5, 5, 3, 3)
    s = act(s, 'a', { type: 'roll' })
    s = act(s, 'a', { type: 'roll' })
    expect(s.p.a?.at).toBe(20)
    const before = s
    s = act(s, 'a', { type: 'roll' })
    expect(s.p.a?.at).toBe(10)
    expect(s.p.a?.jail).toBe(0)
    expect(s.turn).toBe('b')
    expect(kinds(before, s)).toEqual(['roll', 'jailed', 'turn'])
    expect(since(before, s)[0]).toMatchObject({ doubles: true, streak: 3 })
    expect(since(before, s)[1]).toEqual({ k: 'jailed', who: 'a', why: 'doubles' })
    expect(cashOf(s, 'a')).toBe(1500)
  })
})

describe('GO', () => {
  test('pays when passing', () => {
    let s = table(['a', 'b'])
    put(s, 'a', 38)
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    expect(s.p.a?.at).toBe(1)
    expect(cashOf(s, 'a')).toBe(1700)
  })

  test('pays when landing exactly', () => {
    const s = table(['a', 'b'])
    put(s, 'a', 38)
    dice(1, 1)
    const t = act(s, 'a', { type: 'roll' })
    expect(t.p.a?.at).toBe(0)
    expect(cashOf(t, 'a')).toBe(1700)
    expect(kinds(s, t)).toEqual(['roll', 'move', 'cash', 'land'])
  })

  test('the goDouble rule pays 400 landing exactly, 200 passing', () => {
    let s = table(['a', 'b'], { options: { goDouble: true } })
    put(s, 'a', 38)
    dice(1, 1)
    s = act(s, 'a', { type: 'roll' })
    expect(cashOf(s, 'a')).toBe(1900)
    s = table(['a', 'b'], { options: { goDouble: true } })
    put(s, 'a', 38)
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    expect(cashOf(s, 'a')).toBe(1700)
  })

  test('never when sent to jail by the space', () => {
    let s = table(['a', 'b'])
    put(s, 'a', 27)
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    expect(s.p.a?.at).toBe(10)
    expect(s.p.a?.jail).toBe(0)
    expect(cashOf(s, 'a')).toBe(1500)
    expect(s.turn).toBe('b')
  })
})

describe('buying', () => {
  test('pays the printed price', () => {
    let s = table(['a', 'b'])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    const before = s
    s = act(s, 'a', { type: 'buy' })
    expect(cashOf(s, 'a')).toBe(1440)
    expect(s.tiles[3]?.owner).toBe('a')
    expect(s.step).toBe('after')
    expect(kinds(before, s)).toEqual(['cash', 'bought'])
    expect(s.p.a?.stats.bought).toBe(1)
  })

  test('too dear: refused, but cash may be raised first during the decision', () => {
    let s = table(['a', 'b'], { cash: { a: 30 } })
    s.tiles[1] = { owner: 'a', level: 0, mortgaged: false }
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    expect(viewOf(s, 'a').can.buy).toBe(false)
    expect(viewOf(s, 'a').can.decline).toBe(true)
    expect(refusal(s, 'a', { type: 'buy' })).toBe('ما عندك فلوس كافية')
    s = act(s, 'a', { type: 'mortgage', tile: 1 })
    expect(cashOf(s, 'a')).toBe(60)
    s = act(s, 'a', { type: 'buy' })
    expect(s.tiles[3]?.owner).toBe('a')
  })

  test('a whole colour group announces itself', () => {
    let s = table(['a', 'b'])
    s.tiles[1] = { owner: 'a', level: 0, mortgaged: false }
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    const before = s
    s = act(s, 'a', { type: 'buy' })
    expect(since(before, s).at(-1)).toEqual({ k: 'monopoly', who: 'a', group: 'souq' })
  })

  test('declining opens the mandatory auction', () => {
    let s = table(['a', 'b'])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    const before = s
    s = act(s, 'a', { type: 'decline' })
    expect(s.step).toBe('auction')
    expect(s.auction?.lot).toEqual({ kind: 'deed', tile: 3 })
    expect(kinds(before, s)).toEqual(['declined', 'auctionOpen'])
  })
})

describe('the clocks of a turn', () => {
  test('the roll rolls itself, a decision declines, the after step ends itself', () => {
    let s = table(['a', 'b'])
    expect(s.until).toBe(s.busyUntil + ROLL_MS)
    dice(1, 2)
    s = tick(s, s.until)
    expect(s.step).toBe('decide')
    expect(s.until).toBe(s.busyUntil + DECIDE_MS)
    s = tick(s, s.until)
    expect(s.step).toBe('auction')
    s = tick(s, s.auction?.until ?? 0)
    expect(s.step).toBe('after')
    expect(s.until).toBe(s.busyUntil + AFTER_MS)
    s = tick(s, s.until)
    expect(s.turn).toBe('b')
  })

  test('a clock starts from the theatre, not from the tap', () => {
    const s = table(['a', 'b'])
    dice(1, 2)
    const t = act(s, 'a', { type: 'roll' }, s.busyUntil + 5)
    expect(t.busyUntil).toBeGreaterThan(s.busyUntil + 2000)
    expect(t.until).toBe(t.busyUntil + DECIDE_MS)
  })

  test('busyUntil adds up what every phone will watch', () => {
    const s = table(['a', 'b'])
    dice(1, 2)
    const t = act(s, 'a', { type: 'roll' }, s.busyUntil + 5)
    // A roll, three hops and the offer.
    expect(t.busyUntil).toBe(s.busyUntil + 5 + 1250 + (240 + 3 * 210) + 600)
  })

  test('the end key belongs to its player', () => {
    let s = table(['a', 'b'])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    s = act(s, 'a', { type: 'decline' })
    s = tick(s, s.auction?.until ?? 0)
    expect(refusal(s, 'b', { type: 'end' })).toBe('مو دورك')
    const v = viewOf(s, 'a')
    expect(v.can.end).toBe(true)
    s = act(s, 'a', { type: 'end' })
    expect(s.turn).toBe('b')
    expect(s.round).toBe(1)
  })
})

import { afterEach, describe, expect, test } from 'bun:test'
import type { State } from '@engine/games/monopoly/rules'
import { act, cashOf, dice, fairDice, kinds, own, put, refusal, ringOf, since, table, viewOf } from './helpers'

afterEach(fairDice)

function jailed(tries = 0, ids = ['a', 'b']): State {
  const s = table(ids)
  put(s, 'a', 10)
  if (s.p.a) s.p.a.jail = tries
  return s
}

describe('jail', () => {
  test('walking onto 10 is just visiting', () => {
    const s = table(['a', 'b'])
    put(s, 'a', 7)
    dice(1, 2)
    const t = act(s, 'a', { type: 'roll' })
    expect(t.p.a?.jail).toBeNull()
    expect(kinds(s, t)).toEqual(['roll', 'move', 'land'])
  })

  test('the keys and the ring in a cell', () => {
    const s = jailed()
    const v = viewOf(s, 'a')
    expect(v.can.bailPay).toBe(true)
    expect(v.can.bailCard).toBe(false)
    expect(v.can.roll).toBe(true)
    expect(ringOf(s, 'a')).toContain('التوقيف')
    expect(viewOf(s, 'b').can.bailPay).toBe(false)
  })

  test('pay 50, then roll normally: a double rolls again', () => {
    let s = jailed()
    const before = s
    s = act(s, 'a', { type: 'bail', how: 'pay' })
    expect(cashOf(s, 'a')).toBe(1450)
    expect(s.p.a?.jail).toBeNull()
    expect(s.step).toBe('roll')
    expect(kinds(before, s)).toEqual(['cash', 'released'])
    expect(since(before, s)[1]).toEqual({ k: 'released', who: 'a', how: 'pay' })
    dice(5, 5)
    s = act(s, 'a', { type: 'roll' })
    expect(s.p.a?.at).toBe(20)
    expect(s.step).toBe('roll')
  })

  test('short of the 50: refused', () => {
    const s = jailed()
    if (s.p.a) s.p.a.cash = 49
    expect(refusal(s, 'a', { type: 'bail', how: 'pay' })).toBe('ما عندك فلوس كافية')
    expect(viewOf(s, 'a').can.bailPay).toBe(false)
  })

  test('use a card, which goes back under its deck', () => {
    let s = jailed()
    s.p.a?.cards.push('chest')
    s.decks.chest = s.decks.chest.filter((c) => c !== 4)
    expect(viewOf(s, 'a').can.bailCard).toBe(true)
    const before = s
    s = act(s, 'a', { type: 'bail', how: 'card' })
    expect(s.p.a?.cards).toEqual([])
    expect(s.decks.chest.at(-1)).toBe(4)
    expect(s.p.a?.jail).toBeNull()
    expect(cashOf(s, 'a')).toBe(1500)
    expect(since(before, s)).toEqual([
      { k: 'jailCard', who: 'a', deck: 'chest', delta: -1 },
      { k: 'released', who: 'a', how: 'card' },
    ])
  })

  test('no card: refused; bail is for one\'s own turn', () => {
    expect(refusal(jailed(), 'a', { type: 'bail', how: 'card' })).toContain('واسطة')
    const s = jailed()
    s.turn = 'b'
    expect(refusal(s, 'a', { type: 'bail', how: 'pay' })).toBe('مو دورك')
    expect(refusal(table(['a', 'b']), 'a', { type: 'bail', how: 'pay' })).toContain('مو بالتوقيف')
  })

  test('doubles out: moves by that roll, no extra roll', () => {
    const s = jailed(1)
    dice(5, 5)
    const t = act(s, 'a', { type: 'roll' })
    expect(t.p.a?.jail).toBeNull()
    expect(t.p.a?.at).toBe(20)
    expect(t.step).toBe('after')
    expect(t.again).toBe(false)
    expect(kinds(s, t)).toEqual(['jailTry', 'released', 'move', 'land'])
    expect(since(s, t)[0]).toEqual({ k: 'jailTry', who: 'a', dice: [5, 5], ok: true, tries: 2 })
    expect(since(s, t)[1]).toEqual({ k: 'released', who: 'a', how: 'doubles' })
  })

  test('a failed try ends the turn and counts', () => {
    let s = jailed()
    dice(1, 2)
    const before = s
    s = act(s, 'a', { type: 'roll' })
    expect(s.p.a?.jail).toBe(1)
    expect(s.p.a?.at).toBe(10)
    expect(s.turn).toBe('b')
    expect(cashOf(s, 'a')).toBe(1500)
    expect(since(before, s)[0]).toMatchObject({ k: 'jailTry', ok: false, tries: 1 })
    expect(viewOf(s, 'a').players.find((p) => p.you)?.jail).toBe(1)
  })

  test('the third failed try: pay 50 and move by that roll', () => {
    const s = jailed(2)
    dice(1, 2)
    const t = act(s, 'a', { type: 'roll' })
    expect(t.p.a?.jail).toBeNull()
    expect(t.p.a?.at).toBe(13)
    expect(cashOf(t, 'a')).toBe(1450)
    expect(kinds(s, t)).toEqual(['jailTry', 'released', 'cash', 'move', 'offerBuy'])
    expect(since(s, t)[1]).toEqual({ k: 'released', who: 'a', how: 'forced' })
  })

  test('the third failed try, short: a debt first, then the move', () => {
    let s = jailed(2)
    if (s.p.a) s.p.a.cash = 10
    own(s, 'a', [1])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    expect(s.debts[0]).toMatchObject({ who: 'a', amount: 50, why: 'bail' })
    expect(s.p.a?.at).toBe(10)
    expect(viewOf(s, 'a').can.roll).toBe(false)
    s = act(s, 'a', { type: 'mortgage', tile: 1 })
    expect(cashOf(s, 'a')).toBe(40)
    expect(s.debts).toHaveLength(1)
    own(s, 'a', [3])
    s = act(s, 'a', { type: 'mortgage', tile: 3 })
    expect(s.debts).toHaveLength(0)
    expect(cashOf(s, 'a')).toBe(20)
    expect(s.p.a?.at).toBe(13)
    expect(s.pendingMove).toBeNull()
    expect(s.step).toBe('decide')
  })

  test('in jail a player still collects, builds, bids, mortgages and trades', () => {
    let s = jailed()
    own(s, 'a', [1, 3, 6])
    s = act(s, 'a', { type: 'build', tile: 1 })
    s = act(s, 'a', { type: 'mortgage', tile: 6 })
    s = act(s, 'a', { type: 'offer', to: 'b', give: { cash: 1, tiles: [], cards: 0 }, get: { cash: 0, tiles: [], cards: 0 } })
    expect(s.trades).toHaveLength(1)
    s.turn = 'b'
    put(s, 'b', 30 - 3 - 0)
    own(s, 'a', [29])
    dice(1, 1)
    put(s, 'b', 27)
    s = act(s, 'b', { type: 'roll' })
    s = act(s, 'a', { type: 'askRent' })
    expect(cashOf(s, 'b')).toBe(1500 - 24)
  })

  test('sending the current turn\'s roller to jail does not pay at GO by a card from past it', () => {
    let s = table(['a', 'b'])
    put(s, 'a', 33)
    s.decks.chest = [5, ...s.decks.chest.filter((c) => c !== 5)]
    put(s, 'a', 30)
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    expect(s.p.a?.at).toBe(10)
    expect(cashOf(s, 'a')).toBe(1500)
  })
})

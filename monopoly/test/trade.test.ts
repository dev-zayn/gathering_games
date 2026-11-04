import { afterEach, describe, expect, test } from 'bun:test'
import { TRADE_MS } from '@engine/games/monopoly/rules'
import { act, cashOf, dice, fairDice, kinds, own, refusal, ringOf, since, table, tick, viewOf } from './helpers'

afterEach(fairDice)

const none = { cash: 0, tiles: [], cards: 0 }

describe('trades', () => {
  test('cash, deeds and cards in any mix, on anyone\'s turn', () => {
    let s = table(['a', 'b', 'c'], { turn: 'c' })
    own(s, 'a', [1])
    own(s, 'b', [5])
    s.p.b?.cards.push('chance')
    s.decks.chance = s.decks.chance.filter((c) => c !== 8)
    const before = s
    s = act(s, 'a', { type: 'offer', to: 'b', give: { cash: 100, tiles: [1], cards: 0 }, get: { cash: 20, tiles: [5], cards: 1 } })
    expect(kinds(before, s)).toEqual(['tradeSent'])
    expect(viewOf(s, 'a').trades).toHaveLength(1)
    expect(viewOf(s, 'b').trades).toHaveLength(1)
    expect(viewOf(s, 'c').trades).toHaveLength(0)
    expect(ringOf(s, 'b')).toBe('علي عنده عرض إلك')
    const id = s.trades[0]?.id
    const mid = s
    s = act(s, 'b', { type: 'accept', id })
    expect(s.tiles[1]?.owner).toBe('b')
    expect(s.tiles[5]?.owner).toBe('a')
    expect(cashOf(s, 'a')).toBe(1420)
    expect(cashOf(s, 'b')).toBe(1580)
    expect(s.p.a?.cards).toEqual(['chance'])
    expect(s.p.b?.cards).toEqual([])
    expect(kinds(mid, s)).toEqual(['tradeDone', 'cash', 'deed', 'cash', 'deed', 'jailCard', 'jailCard'])
    expect(s.p.a?.stats.trades).toBe(1)
    expect(s.trades).toHaveLength(0)
  })

  test('the checks when offered', () => {
    const s = table(['a', 'b'])
    own(s, 'a', [1])
    own(s, 'b', [5, 37, 39])
    s.tiles[39] = { owner: 'b', level: 1, mortgaged: false }
    s.houses -= 1
    expect(refusal(s, 'a', { type: 'offer', to: 'a', give: { ...none, cash: 1 }, get: none })).toContain('نفسك')
    expect(refusal(s, 'a', { type: 'offer', to: 'zz', give: { ...none, cash: 1 }, get: none })).toContain('مو باللعبة')
    expect(refusal(s, 'a', { type: 'offer', to: 'b', give: none, get: none })).toBe('العرض فارغ')
    expect(refusal(s, 'a', { type: 'offer', to: 'b', give: { ...none, cash: 2000 }, get: none })).toBe('ما عندك فلوس كافية')
    expect(refusal(s, 'a', { type: 'offer', to: 'b', give: none, get: { ...none, cash: 2000 } })).toBe('ما عنده هالمبلغ')
    expect(refusal(s, 'a', { type: 'offer', to: 'b', give: { ...none, tiles: [3] }, get: none })).toContain('مو ملكك')
    expect(refusal(s, 'a', { type: 'offer', to: 'b', give: none, get: { ...none, tiles: [1] } })).toContain('مو ملكه')
    expect(refusal(s, 'a', { type: 'offer', to: 'b', give: { ...none, cards: 1 }, get: none })).toContain('الواسطة')
    expect(refusal(s, 'a', { type: 'offer', to: 'b', give: { cash: -5, tiles: [], cards: 0 }, get: none })).toBe('العرض مو صحيح')
    expect(refusal(s, 'a', { type: 'offer', to: 'b', give: { cash: 1.5, tiles: [], cards: 0 }, get: none })).toBe('العرض مو صحيح')
    expect(refusal(s, 'a', { type: 'offer', to: 'b', give: { ...none, tiles: [2] }, get: none })).toBe('العرض مو صحيح')
    // A deed in a group with buildings may not trade, even a bare street of it.
    expect(refusal(s, 'a', { type: 'offer', to: 'b', give: none, get: { ...none, tiles: [37] } })).toContain('بنايات')
    expect(viewOf(s, 'b').can.tradable).toEqual([1, 5])
  })

  test('one open offer per player', () => {
    let s = table(['a', 'b', 'c'])
    s = act(s, 'a', { type: 'offer', to: 'b', give: { ...none, cash: 1 }, get: none })
    expect(viewOf(s, 'a').can.offer).toBe(false)
    expect(refusal(s, 'a', { type: 'offer', to: 'c', give: { ...none, cash: 1 }, get: none })).toContain('مفتوح')
    s = act(s, 'b', { type: 'offer', to: 'a', give: { ...none, cash: 1 }, get: none })
    expect(s.trades).toHaveLength(2)
  })

  test('re-validated on acceptance: what has gone cannot change hands', () => {
    let s = table(['a', 'b'])
    own(s, 'a', [1, 3])
    s = act(s, 'a', { type: 'offer', to: 'b', give: { ...none, tiles: [1] }, get: { ...none, cash: 100 } })
    const id = s.trades[0]?.id
    const built = act(s, 'a', { type: 'build', tile: 1 })
    expect(refusal(built, 'b', { type: 'accept', id })).toContain('بنايات')
    const spent = structuredClone(s)
    if (spent.p.b) spent.p.b.cash = 50
    expect(refusal(spent, 'b', { type: 'accept', id })).toContain('فلوس')
    const gave = structuredClone(s)
    gave.tiles[1] = { owner: 'b', level: 0, mortgaged: false }
    expect(refusal(gave, 'b', { type: 'accept', id })).toContain('مو ملكه')
  })

  test('only the offer\'s other end accepts or rejects, only its sender cancels', () => {
    let s = table(['a', 'b', 'c'])
    s = act(s, 'a', { type: 'offer', to: 'b', give: { ...none, cash: 1 }, get: none })
    const id = s.trades[0]?.id
    expect(refusal(s, 'c', { type: 'accept', id })).toBe('ماكو هيچ عرض')
    expect(refusal(s, 'a', { type: 'accept', id })).toBe('ماكو هيچ عرض')
    expect(refusal(s, 'c', { type: 'reject', id })).toBe('ماكو هيچ عرض')
    expect(refusal(s, 'b', { type: 'cancelOffer', id })).toBe('ماكو هيچ عرض')
    const no = act(s, 'b', { type: 'reject', id })
    expect(since(s, no)[0]).toMatchObject({ k: 'tradeNo', how: 'rejected' })
    const off = act(s, 'a', { type: 'cancelOffer', id })
    expect(since(s, off)[0]).toMatchObject({ k: 'tradeNo', how: 'cancelled' })
    expect(off.trades).toHaveLength(0)
  })

  test('expires after a minute from its theatre', () => {
    let s = table(['a', 'b'])
    s = act(s, 'a', { type: 'offer', to: 'b', give: { ...none, cash: 1 }, get: none })
    expect(s.trades[0]?.until).toBe(s.busyUntil + TRADE_MS)
    const before = s
    s = tick(s, s.trades[0]?.until ?? 0)
    expect(s.trades).toHaveLength(0)
    expect(since(before, s)[0]).toMatchObject({ k: 'tradeNo', how: 'expired' })
  })

  test('a mortgaged deed trades, at no extra cost, and stays mortgaged', () => {
    let s = table(['a', 'b'])
    own(s, 'a', [1], 0, true)
    s = act(s, 'a', { type: 'offer', to: 'b', give: { ...none, tiles: [1] }, get: none })
    s = act(s, 'b', { type: 'accept', id: s.trades[0]?.id })
    expect(s.tiles[1]).toEqual({ owner: 'b', level: 0, mortgaged: true })
    expect(cashOf(s, 'b')).toBe(1500)
  })

  test('a set completed by trade is announced', () => {
    let s = table(['a', 'b'])
    own(s, 'a', [1])
    own(s, 'b', [3])
    s = act(s, 'a', { type: 'offer', to: 'b', give: { ...none, tiles: [1] }, get: none })
    s = act(s, 'b', { type: 'accept', id: s.trades[0]?.id })
    expect(s.log.at(-1)?.e).toEqual({ k: 'monopoly', who: 'b', group: 'souq' })
  })

  test('a whole set handed over in one trade is one announcement', () => {
    let s = table(['a', 'b'])
    own(s, 'a', [1, 3])
    s = act(s, 'a', { type: 'offer', to: 'b', give: { ...none, tiles: [1, 3] }, get: none })
    const before = s
    s = act(s, 'b', { type: 'accept', id: s.trades[0]?.id })
    expect(kinds(before, s).filter((k) => k === 'monopoly')).toHaveLength(1)
  })

  test('during a debt: the cash clears it', () => {
    let s = table(['a', 'b', 'c'], { cash: { a: 0 } })
    own(s, 'b', [3])
    own(s, 'a', [37])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    s = act(s, 'b', { type: 'askRent' })
    expect(s.debts).toHaveLength(1)
    s = act(s, 'a', { type: 'offer', to: 'c', give: { ...none, tiles: [37] }, get: { ...none, cash: 100 } })
    s = act(s, 'c', { type: 'accept', id: s.trades[0]?.id })
    expect(s.debts).toHaveLength(0)
    expect(cashOf(s, 'a')).toBe(96)
    expect(cashOf(s, 'b')).toBe(1504)
  })

  test('not before the game runs', () => {
    const s = table(['a', 'b'])
    s.phase = 'order'
    expect(refusal(s, 'a', { type: 'offer', to: 'b', give: { ...none, cash: 1 }, get: none })).toBe('مو هسه')
  })
})

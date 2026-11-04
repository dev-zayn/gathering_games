import { afterEach, describe, expect, test } from 'bun:test'
import { AUCTION_BID_MS, AUCTION_OPEN_MS, type State } from '@engine/games/monopoly/rules'
import { act, cashOf, dice, fairDice, kinds, put, refusal, since, table, tick, viewOf } from './helpers'

afterEach(fairDice)

/** a has declined the deed on space 3; the hammer is up. */
function opened(ids = ['a', 'b', 'c'], cash: Record<string, number> = {}): State {
  let s = table(ids, { cash })
  dice(1, 2)
  s = act(s, 'a', { type: 'roll' })
  return act(s, 'a', { type: 'decline' })
}

describe('a deed under the hammer', () => {
  test('opens at 10 for 12 seconds after the theatre, everyone in, the decliner too', () => {
    const s = opened()
    expect(s.auction?.min).toBe(10)
    expect(s.auction?.until).toBe(s.busyUntil + AUCTION_OPEN_MS)
    expect(s.auction?.bidders).toEqual(['a', 'b', 'c'])
    expect(viewOf(s, 'a').can.bid).toBe(true)
    expect(viewOf(s, 'b').can.bid).toBe(true)
  })

  test('a bid must clear the high bid and fit the bidder\'s cash', () => {
    let s = opened(['a', 'b', 'c'], { c: 12 })
    expect(refusal(s, 'b', { type: 'bid', amount: 9 })).toContain('تزيد')
    s = act(s, 'b', { type: 'bid', amount: 10 })
    expect(refusal(s, 'c', { type: 'bid', amount: 10 })).toContain('تزيد')
    expect(refusal(s, 'b', { type: 'bid', amount: 11 })).toContain('أعلى')
    expect(refusal(s, 'c', { type: 'bid', amount: 13 })).toBe('ما عندك فلوس كافية')
    expect(refusal(s, 'c', { type: 'bid', amount: 11.5 })).toBe('المبلغ مو صحيح')
    s = act(s, 'c', { type: 'bid', amount: 11 })
    expect(s.auction?.high).toEqual({ who: 'c', amount: 11 })
  })

  test('no turn order: the decliner may win it', () => {
    let s = opened()
    s = act(s, 'b', { type: 'bid', amount: 20 })
    s = act(s, 'a', { type: 'bid', amount: 25 })
    s = act(s, 'b', { type: 'bidPass' })
    s = act(s, 'c', { type: 'bidPass' })
    expect(s.auction).toBeNull()
    expect(s.tiles[3]?.owner).toBe('a')
    expect(cashOf(s, 'a')).toBe(1475)
    expect(s.step).toBe('after')
  })

  test('each bid guarantees at least 7 seconds after its theatre', () => {
    let s = opened()
    const end = s.auction?.until ?? 0
    const nearly = end - 100
    s = act(s, 'b', { type: 'bid', amount: 10 }, nearly)
    expect(s.auction?.until).toBe(s.busyUntil + AUCTION_BID_MS)
    expect(s.auction?.until).toBeGreaterThan(end)
    // A bid with plenty of time left leaves the clock alone.
    const long = opened()
    const t = act(long, 'b', { type: 'bid', amount: 10 }, long.busyUntil + 1)
    expect(t.auction?.until).toBe(long.auction?.until)
  })

  test('the clock runs out: the winner pays the bank', () => {
    let s = opened()
    s = act(s, 'b', { type: 'bid', amount: 40 })
    const before = s
    s = tick(s, s.auction?.until ?? 0)
    expect(s.tiles[3]).toEqual({ owner: 'b', level: 0, mortgaged: false })
    expect(cashOf(s, 'b')).toBe(1460)
    expect(s.auction).toBeNull()
    expect(kinds(before, s)).toEqual(['auctionWon', 'cash'])
    expect(s.p.b?.stats.bought).toBe(1)
  })

  test('no bids: it stays with the bank', () => {
    let s = opened()
    const before = s
    s = tick(s, s.auction?.until ?? 0)
    expect(s.tiles[3]).toBeNull()
    expect(kinds(before, s)).toEqual(['auctionVoid'])
    expect(s.step).toBe('after')
  })

  test('everyone passing closes it at once, and the high bidder cannot pass', () => {
    let s = opened()
    s = act(s, 'a', { type: 'bidPass' })
    expect(refusal(s, 'a', { type: 'bid', amount: 50 })).toBe('انسحبت من هالمزاد')
    s = act(s, 'b', { type: 'bid', amount: 15 })
    expect(refusal(s, 'b', { type: 'bidPass' })).toContain('أعلى')
    s = act(s, 'c', { type: 'bidPass' })
    expect(s.auction).toBeNull()
    expect(s.tiles[3]?.owner).toBe('b')

    let n = opened()
    n = act(n, 'a', { type: 'bidPass' })
    n = act(n, 'b', { type: 'bidPass' })
    n = act(n, 'c', { type: 'bidPass' })
    expect(n.auction).toBeNull()
    expect(n.tiles[3]).toBeNull()
  })

  test('after doubles the hammer falls and the second roll follows', () => {
    let s = table(['a', 'b'])
    put(s, 'a', 1)
    dice(1, 1)
    s = act(s, 'a', { type: 'roll' })
    s = act(s, 'a', { type: 'decline' })
    s = tick(s, s.auction?.until ?? 0)
    expect(s.step).toBe('roll')
    expect(s.turn).toBe('a')
  })

  test('a winner who has spent their bid is held to it: a debt', () => {
    let s = opened(['a', 'b', 'c'], { b: 100 })
    s = act(s, 'b', { type: 'bid', amount: 100 })
    if (s.p.b) s.p.b.cash = 40 // a rent asked meanwhile, say
    const before = s
    s = tick(s, s.auction?.until ?? 0)
    expect(s.tiles[3]?.owner).toBe('b')
    expect(since(before, s).map((e) => e.k)).toEqual(['auctionWon', 'debt'])
    expect(s.debts[0]).toMatchObject({ who: 'b', amount: 100 })
  })
})

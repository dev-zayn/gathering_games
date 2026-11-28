import { afterEach, describe, expect, test } from 'bun:test'
import { DEBT_MS, type State } from '@engine/games/monopoly/rules'
import { act, cashOf, dice, fairDice, kinds, levelOf, own, put, refusal, ringOf, since, table, tick, viewOf } from './helpers'

afterEach(fairDice)

/** a has walked onto b's street and the rent is asked, more than a holds. */
function inDebt(cash: number, ids = ['a', 'b', 'c']): State {
  const s = table(ids, { cash: { a: cash } })
  own(s, 'b', [3], 2)
  own(s, 'b', [1], 1)
  dice(1, 2)
  return act(act(s, 'a', { type: 'roll' }), 'b', { type: 'askRent' })
}

describe('a debt', () => {
  test('pauses the game on them, and the money moves by itself when the cash covers it', () => {
    let s = inDebt(10)
    expect(s.debts[0]).toMatchObject({ who: 'a', to: 'b', amount: 60, why: 'rent', tile: 3 })
    expect(s.debts[0]?.until).toBe(s.busyUntil + DEBT_MS)
    expect(viewOf(s, 'a').debts[0]).toMatchObject({ who: 'a', to: 'b', amount: 60, raisable: 10 })
    expect(ringOf(s, 'a')).toContain('دين')
    expect(s.log.at(-1)?.e).toEqual({ k: 'debt', who: 'a', to: 'b', amount: 60 })
    // The turn cannot go on.
    expect(refusal(s, 'a', { type: 'end' })).toContain('الدين')
    expect(viewOf(s, 'a').can.end).toBe(false)
    expect(viewOf(s, 'a').until).toBe(s.debts[0]?.until ?? 0)
    // Raising it.
    own(s, 'a', [37])
    const before = s
    s = act(s, 'a', { type: 'mortgage', tile: 37 })
    expect(s.debts).toHaveLength(0)
    expect(cashOf(s, 'a')).toBe(10 + 175 - 60)
    expect(cashOf(s, 'b')).toBe(1560)
    expect(kinds(before, s)).toEqual(['mortgaged', 'cash', 'cash'])
    expect(s.p.a?.stats.rentPaid).toBe(60)
    expect(s.step).toBe('after')
    expect(viewOf(s, 'a').can.end).toBe(true)
  })

  test('owed money is not theirs to spend: no lifting or building with it', () => {
    // a owes b 60 with 55 in hand: enough to lift a mortgage of 33 or raise a house of 50, but it is b's.
    const s = inDebt(55)
    expect(s.debts[0]).toMatchObject({ who: 'a', to: 'b', amount: 60 })
    own(s, 'a', [6, 8, 9])
    own(s, 'a', [39], 0, true)
    own(s, 'a', [1], 0, true)
    expect(refusal(s, 'a', { type: 'unmortgage', tile: 1 })).toBe('ما عندك فلوس كافية')
    expect(refusal(s, 'a', { type: 'build', tile: 6 })).toBe('ما عندك فلوس كافية')
    expect(viewOf(s, 'a').can.unmortgage).toEqual([])
    expect(viewOf(s, 'a').can.build).toEqual([])
    // Mortgaging and selling, which raise it, are still there.
    expect(viewOf(s, 'a').can.mortgage).toEqual([6, 8, 9])
  })

  test('a debtor cannot bid what they owe', () => {
    const s = inDebt(55)
    s.auction = { lot: { kind: 'deed', tile: 37 }, min: 10, high: null, until: s.now + 60_000, passed: [], bidders: ['a', 'b', 'c'] }
    s.step = 'auction'
    s.back = 'after'
    expect(refusal(s, 'a', { type: 'bid', amount: 10 })).toBe('ما عندك فلوس كافية')
    expect(viewOf(s, 'a').can.bid).toBe(false)
    expect(viewOf(s, 'c').can.bid).toBe(true)
  })

  test('a fresh clock for the turn when it clears', () => {
    let s = inDebt(10)
    own(s, 'a', [37])
    const u = s.until
    s = act(s, 'a', { type: 'mortgage', tile: 37 }, s.debts[0]?.until ?? 0)
    expect(s.until).toBeGreaterThan(u)
    expect(s.until).toBe(s.busyUntil + 25_000)
  })

  test('the next player waits for it', () => {
    let s = table(['a', 'b', 'c'], { cash: { a: 0 } })
    own(s, 'b', [3])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    s = act(s, 'a', { type: 'end' })
    s = act(s, 'b', { type: 'askRent' })
    expect(s.turn).toBe('b')
    expect(s.debts).toHaveLength(1)
    expect(refusal(s, 'b', { type: 'roll' })).toContain('الدين')
    expect(viewOf(s, 'b').can.roll).toBe(false)
  })

  test('bankrupt is refused while it can still be raised', () => {
    const s = inDebt(10)
    own(s, 'a', [37])
    expect(viewOf(s, 'a').can.bankrupt).toBe(false)
    expect(refusal(s, 'a', { type: 'bankrupt' })).toContain('تدبّر')
    expect(refusal(s, 'b', { type: 'bankrupt' })).toBe('ما عليك دين')
  })

  test('the clock runs out: the brain raises it for them', () => {
    let s = inDebt(10)
    own(s, 'a', [1 + 5, 8]) // water: cheapest mortgaged first
    s = tick(s, s.debts[0]?.until ?? 0)
    expect(s.debts).toHaveLength(0)
    expect(s.tiles[6]?.mortgaged).toBe(true)
    expect(s.tiles[8]?.mortgaged).toBe(false)
    expect(cashOf(s, 'b')).toBe(1560)
    expect(s.out).toEqual([])
  })

  test('the clock runs out and it cannot be raised: bankruptcy', () => {
    let s = inDebt(10)
    s = tick(s, s.debts[0]?.until ?? 0)
    expect(s.out).toEqual(['a'])
    expect(cashOf(s, 'b')).toBe(1510)
    expect(s.turn).toBe('b')
  })
})

describe('bankruptcy to a player', () => {
  test('buildings sold at half, all the cash, every deed and card; mortgaged stay mortgaged', () => {
    let s = table(['a', 'b', 'c'], { cash: { a: 10 } })
    own(s, 'b', [37, 39], 5)
    own(s, 'a', [1, 3], 2)
    own(s, 'a', [5], 0, true)
    s.p.a?.cards.push('chance')
    s.decks.chance = s.decks.chance.filter((c) => c !== 8)
    put(s, 'a', 36)
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' }) // onto b's 39: 2000
    expect(s.rents).toMatchObject([{ amount: 2000 }])
    s = act(s, 'b', { type: 'askRent' })
    expect(viewOf(s, 'a').can.bankrupt).toBe(true)
    expect(viewOf(s, 'a').debts[0]?.raisable).toBe(10 + 50 + 50 + 60 + 0)
    const before = s
    const cashB = cashOf(s, 'b')
    s = act(s, 'a', { type: 'bankrupt' })
    expect(s.out).toEqual(['a'])
    expect(cashOf(s, 'a')).toBe(0)
    expect(cashOf(s, 'b')).toBe(cashB + 10 + 50 + 50)
    expect(levelOf(s, 1)).toBe(0)
    expect(s.tiles[1]).toEqual({ owner: 'b', level: 0, mortgaged: false })
    expect(s.tiles[5]).toEqual({ owner: 'b', level: 0, mortgaged: true })
    expect(s.p.b?.cards).toEqual(['chance'])
    expect(s.houses).toBe(32)
    expect(s.debts).toHaveLength(0)
    const events = since(before, s)
    expect(events[0]).toEqual({ k: 'bankrupt', who: 'a', to: 'b' })
    expect(events).toContainEqual({ k: 'level', tile: 1, owner: 'a', level: 0, was: 2, why: 'bankrupt' })
    expect(events).toContainEqual({ k: 'cash', from: 'bank', to: 'a', amount: 50, why: 'sell', tile: 1 })
    expect(events).toContainEqual({ k: 'cash', from: 'a', to: 'b', amount: 110, why: 'bankrupt' })
    expect(events).toContainEqual({ k: 'deed', tile: 5, to: 'b', why: 'bankrupt' })
    expect(events).toContainEqual({ k: 'jailCard', who: 'a', deck: 'chance', delta: -1 })
    expect(events).toContainEqual({ k: 'jailCard', who: 'b', deck: 'chance', delta: 1 })
    expect(events.filter((e) => e.k === 'monopoly')).toEqual([{ k: 'monopoly', who: 'b', group: 'souq' }])
    expect(s.turn).toBe('b')
    expect(s.auction).toBeNull()
  })

  test('a hotel\'s worth of half is five levels', () => {
    let s = table(['a', 'b', 'c'], { cash: { a: 0 } })
    own(s, 'b', [39], 0)
    own(s, 'b', [37], 0)
    own(s, 'a', [1, 3], 5)
    s.tiles[39] = { owner: 'b', level: 5, mortgaged: false }
    s.tiles[37] = { owner: 'b', level: 5, mortgaged: false }
    s.hotels -= 2
    put(s, 'a', 36)
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    s = act(s, 'b', { type: 'askRent' })
    const cashB = cashOf(s, 'b')
    s = act(s, 'a', { type: 'bankrupt' })
    expect(cashOf(s, 'b')).toBe(cashB + 2 * 125)
    expect(s.hotels).toBe(10)
  })

  test('the last one standing wins', () => {
    let s = table(['a', 'b'], { cash: { a: 0 } })
    own(s, 'b', [3])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    s = act(s, 'b', { type: 'askRent' })
    const before = s
    s = act(s, 'a', { type: 'bankrupt' })
    expect(s.phase).toBe('over')
    expect(s.winner).toBe('b')
    expect(since(before, s).at(-1)).toEqual({ k: 'over', winner: 'b' })
    expect(viewOf(s, 'b').stats?.b?.worthByRound).toBeDefined()
    expect(viewOf(s, 'b').outOrder).toEqual(['a'])
  })
})

describe('bankruptcy to the bank', () => {
  function broke(): State {
    const s = table(['a', 'b', 'c'], { cash: { a: 150 } })
    own(s, 'a', [1, 3], 1)
    own(s, 'a', [15], 0, true)
    s.p.a?.cards.push('chest')
    s.decks.chest = s.decks.chest.filter((c) => c !== 4)
    return s
  }

  test('cash gone, buildings boxed, cards under, every deed back and auctioned one after another', () => {
    let s = broke()
    // The income tax on 4, more than can be raised.
    if (s.p.a) s.p.a.cash = 0
    s.tiles[1] = { owner: 'a', level: 0, mortgaged: true }
    s.tiles[3] = { owner: 'a', level: 0, mortgaged: true }
    s.houses = 32
    put(s, 'a', 1)
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    expect(s.debts[0]).toMatchObject({ who: 'a', to: 'bank', amount: 200, why: 'tax', tile: 4 })
    const before = s
    s = act(s, 'a', { type: 'bankrupt' })
    const events = since(before, s)
    expect(events[0]).toEqual({ k: 'bankrupt', who: 'a', to: 'bank' })
    expect(events).toContainEqual({ k: 'jailCard', who: 'a', deck: 'chest', delta: -1 })
    expect(events).toContainEqual({ k: 'deed', tile: 1, to: null, why: 'bankrupt' })
    expect(s.decks.chest).toContain(4)
    expect(s.tiles[1]).toBeNull()
    expect(s.tiles[15]).toBeNull()
    // The first deed's hammer is up, the turn waits behind them.
    expect(s.auction?.lot).toEqual({ kind: 'deed', tile: 1 })
    expect(s.queue).toEqual([3, 15])
    expect(s.step).toBe('auction')
    expect(s.back).toBe('next')
    expect(s.auction?.bidders).toEqual(['b', 'c'])
    s = act(s, 'b', { type: 'bid', amount: 10 })
    s = act(s, 'c', { type: 'bidPass' })
    expect(s.tiles[1]).toEqual({ owner: 'b', level: 0, mortgaged: false })
    expect(s.auction?.lot).toEqual({ kind: 'deed', tile: 3 })
    s = tick(s, s.auction?.until ?? 0)
    expect(s.tiles[3]).toBeNull()
    expect(s.auction?.lot).toEqual({ kind: 'deed', tile: 15 })
    s = act(s, 'c', { type: 'bid', amount: 99 })
    s = act(s, 'b', { type: 'bidPass' })
    // A deed that was mortgaged comes back clean.
    expect(s.tiles[15]).toEqual({ owner: 'c', level: 0, mortgaged: false })
    expect(s.auction).toBeNull()
    expect(s.turn).toBe('b')
    expect(s.step).toBe('roll')
  })

  test('the pot rule: a debt to the garage goes bankrupt to the bank', () => {
    let s = table(['a', 'b', 'c'], { cash: { a: 0 }, options: { pot: true } })
    put(s, 'a', 1)
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    expect(s.debts[0]?.to).toBe('pot')
    s = act(s, 'a', { type: 'bankrupt' })
    expect(s.log.find((l) => l.e.k === 'bankrupt')?.e).toEqual({ k: 'bankrupt', who: 'a', to: 'bank' })
    expect(s.turn).toBe('b')
    expect(s.pot).toBe(0)
  })
})

describe('resigning', () => {
  test('at any moment: the current player, and the turn moves on', () => {
    let s = table(['a', 'b', 'c'])
    own(s, 'a', [5])
    const before = s
    s = act(s, 'a', { type: 'resign' })
    expect(s.out).toEqual(['a'])
    expect(since(before, s)[0]).toEqual({ k: 'bankrupt', who: 'a', to: 'bank' })
    expect(since(before, s)).toContainEqual({ k: 'deed', tile: 5, to: null, why: 'resign' })
    expect(since(before, s)).toContainEqual({ k: 'cash', from: 'a', to: 'bank', amount: 1500, why: 'bankrupt' })
    s = tick(s, s.auction?.until ?? 0)
    expect(s.turn).toBe('b')
  })

  test('with nothing to auction the turn moves at once', () => {
    let s = table(['a', 'b', 'c'])
    s = act(s, 'a', { type: 'resign' })
    expect(s.turn).toBe('b')
    expect(refusal(s, 'a', { type: 'roll' })).toBe('طلعت من اللعبة: تفرّج')
    expect(refusal(s, 'a', { type: 'resign' })).toBe('طلعت من اللعبة: تفرّج')
  })

  test('off one\'s turn the turn stays', () => {
    let s = table(['a', 'b', 'c'])
    s = act(s, 'b', { type: 'resign' })
    expect(s.turn).toBe('a')
    expect(s.step).toBe('roll')
    expect(s.out).toEqual(['b'])
    // The turn skips them.
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    s = act(s, 'a', { type: 'decline' })
    s = tick(s, s.auction?.until ?? 0)
    s = act(s, 'a', { type: 'end' })
    expect(s.turn).toBe('c')
  })

  test('during their debt: it clears, and the creditor gets nothing', () => {
    let s = inDebt(10)
    s = act(s, 'a', { type: 'resign' })
    expect(s.debts).toHaveLength(0)
    expect(cashOf(s, 'b')).toBe(1500)
    expect(s.turn).toBe('b')
  })

  test('while deciding: the deed goes under the hammer', () => {
    let s = table(['a', 'b', 'c'])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    s = act(s, 'a', { type: 'resign' })
    expect(s.auction?.lot).toEqual({ kind: 'deed', tile: 3 })
    expect(s.offer).toBeNull()
    s = act(s, 'b', { type: 'bidPass' })
    s = act(s, 'c', { type: 'bidPass' })
    expect(s.turn).toBe('b')
  })

  test('the high bidder resigning clears the bid', () => {
    let s = table(['a', 'b', 'c'])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    s = act(s, 'a', { type: 'decline' })
    s = act(s, 'b', { type: 'bid', amount: 50 })
    s = act(s, 'b', { type: 'resign' })
    expect(s.auction?.high).toBeNull()
    expect(s.auction?.bidders).toEqual(['a', 'c'])
    s = act(s, 'c', { type: 'bid', amount: 20 })
    s = act(s, 'a', { type: 'bidPass' })
    expect(s.tiles[3]?.owner).toBe('c')
    expect(s.step).toBe('after')
  })

  test('the turn\'s player resigning during their auction: the hammer falls, then the next turn', () => {
    let s = table(['a', 'b', 'c'])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    s = act(s, 'a', { type: 'decline' })
    s = act(s, 'a', { type: 'resign' })
    expect(s.step).toBe('auction')
    s = act(s, 'b', { type: 'bid', amount: 20 })
    s = act(s, 'c', { type: 'bidPass' })
    expect(s.tiles[3]?.owner).toBe('b')
    expect(s.turn).toBe('b')
  })

  test('their open offers die with them, their rent too', () => {
    let s = table(['a', 'b', 'c'])
    own(s, 'c', [3])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    s = act(s, 'b', { type: 'offer', to: 'a', give: { cash: 1, tiles: [], cards: 0 }, get: { cash: 0, tiles: [], cards: 0 } })
    const before = s
    s = act(s, 'a', { type: 'resign' })
    expect(s.trades).toHaveLength(0)
    expect(s.rents).toEqual([])
    expect(kinds(before, s)).toContain('tradeNo')
    expect(kinds(before, s)).toContain('rentMissed')
  })

  test('the owner resigning takes the unasked rent with them', () => {
    let s = table(['a', 'b', 'c'])
    own(s, 'b', [3])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    s = act(s, 'b', { type: 'resign' })
    expect(s.rents).toEqual([])
    expect(cashOf(s, 'a')).toBe(1500)
    expect(s.auction?.lot).toEqual({ kind: 'deed', tile: 3 })
  })

  test('a creditor resigning voids what they are owed', () => {
    let s = inDebt(10)
    s = act(s, 'b', { type: 'resign' })
    expect(s.debts).toHaveLength(0)
    expect(s.out).toEqual(['b'])
  })

  test('the last two: the other wins', () => {
    let s = table(['a', 'b'])
    s = act(s, 'b', { type: 'resign' })
    expect(s.phase).toBe('over')
    expect(s.winner).toBe('a')
  })
})

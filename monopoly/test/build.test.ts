import { afterEach, describe, expect, test } from 'bun:test'
import { act, cashOf, fairDice, kinds, levelOf, own, refusal, since, soakHotels, soakHouses, table, tick, viewOf } from './helpers'

afterEach(fairDice)

describe('building', () => {
  test('needs the whole group, none mortgaged', () => {
    let s = table(['a', 'b'])
    own(s, 'a', [1])
    expect(refusal(s, 'a', { type: 'build', tile: 1 })).toContain('المجموعة')
    s = table(['a', 'b'])
    own(s, 'a', [3])
    own(s, 'a', [1], 0, true)
    expect(refusal(s, 'a', { type: 'build', tile: 3 })).toContain('الرهن')
    expect(viewOf(s, 'a').can.build).toEqual([])
    s = table(['a', 'b'])
    own(s, 'b', [1, 3])
    expect(refusal(s, 'a', { type: 'build', tile: 1 })).toBe('هذا مو ملكك')
    expect(refusal(s, 'a', { type: 'build', tile: 5 })).toBe('هذا مو ملكك')
  })

  test('evenly, paying the cost', () => {
    let s = table(['a', 'b'])
    own(s, 'a', [1, 3])
    const before = s
    s = act(s, 'a', { type: 'build', tile: 1 })
    expect(levelOf(s, 1)).toBe(1)
    expect(cashOf(s, 'a')).toBe(1450)
    expect(s.houses).toBe(31)
    expect(kinds(before, s)).toEqual(['cash', 'level'])
    expect(since(before, s)[1]).toEqual({ k: 'level', tile: 1, owner: 'a', level: 1, was: 0, why: 'build' })
    expect(refusal(s, 'a', { type: 'build', tile: 1 })).toContain('بالتساوي')
    expect(viewOf(s, 'a').can.build).toEqual([3])
    s = act(s, 'a', { type: 'build', tile: 3 })
    expect(viewOf(s, 'a').can.build).toEqual([1, 3])
    expect(s.p.a?.stats.built).toBe(2)
  })

  test('at any moment: from jail, on another\'s turn, without landing', () => {
    let s = table(['a', 'b'], { turn: 'b' })
    own(s, 'a', [1, 3])
    if (s.p.a) s.p.a.jail = 1
    s = act(s, 'a', { type: 'build', tile: 3 })
    expect(levelOf(s, 3)).toBe(1)
  })

  test('not before play, not after', () => {
    const s = table(['a', 'b'])
    own(s, 'a', [1, 3])
    s.phase = 'order'
    expect(refusal(s, 'a', { type: 'build', tile: 1 })).toBe('مو هسه')
    s.phase = 'pick'
    expect(refusal(s, 'a', { type: 'build', tile: 1 })).toBe('مو هسه')
    s.phase = 'over'
    expect(refusal(s, 'a', { type: 'build', tile: 1 })).toBe('اللعبة خلصت')
  })

  test('short of cash: refused, and not among the keys', () => {
    const s = table(['a', 'b'], { cash: { a: 49 } })
    own(s, 'a', [1, 3])
    expect(refusal(s, 'a', { type: 'build', tile: 1 })).toBe('ما عندك فلوس كافية')
    expect(viewOf(s, 'a').can.build).toEqual([])
  })

  test('a hotel needs four on every street, costs the build cost, gives four houses back', () => {
    let s = table(['a', 'b'])
    own(s, 'a', [1, 3], 4)
    expect(s.houses).toBe(24)
    s = act(s, 'a', { type: 'build', tile: 3 })
    expect(levelOf(s, 3)).toBe(5)
    expect(s.houses).toBe(28)
    expect(s.hotels).toBe(11)
    expect(cashOf(s, 'a')).toBe(1450)
    expect(refusal(s, 'a', { type: 'build', tile: 3 })).toContain('فندق')
    s = act(s, 'a', { type: 'build', tile: 1 })
    expect(s.hotels).toBe(10)
    expect(s.houses).toBe(32)
  })

  test('no hotel while a sister street is at three', () => {
    const s = table(['a', 'b'])
    own(s, 'a', [1], 3)
    own(s, 'a', [3], 4)
    expect(refusal(s, 'a', { type: 'build', tile: 3 })).toContain('بالتساوي')
  })

  test('an empty box refuses', () => {
    let s = table(['a', 'b'])
    own(s, 'a', [1, 3])
    s.houses = 0
    expect(refusal(s, 'a', { type: 'build', tile: 1 })).toBe('البيوت خلصت')
    s = table(['a', 'b'])
    own(s, 'a', [1, 3], 4)
    s.hotels = 0
    expect(refusal(s, 'a', { type: 'build', tile: 1 })).toBe('الفنادق خلصت')
  })
})

describe('a shortage', () => {
  /** a and b each could build, three houses left in the box. */
  function short(cash: Record<string, number> = {}) {
    const s = table(['a', 'b', 'c'], { cash })
    own(s, 'a', [1, 3])
    own(s, 'b', [6, 8, 9])
    soakHouses(s, 29)
    return s
  }

  test('the request opens an auction for one building instead', () => {
    const s = short()
    const t = act(s, 'a', { type: 'build', tile: 1 })
    expect(levelOf(t, 1)).toBe(0)
    expect(t.houses).toBe(3)
    expect(cashOf(t, 'a')).toBe(1500)
    expect(t.auction).toMatchObject({ lot: { kind: 'house', group: 'souq' }, min: 50, bidders: ['a', 'b'] })
    expect(t.step).toBe('auction')
    expect(viewOf(t, 'c').can.bid).toBe(false)
    expect(refusal(t, 'c', { type: 'bid', amount: 60 })).toBe('هالمزاد مو إلك')
  })

  test('no shortage when nobody else could build or pay', () => {
    const s = short({ b: 10 })
    const t = act(s, 'a', { type: 'build', tile: 1 })
    expect(t.auction).toBeNull()
    expect(levelOf(t, 1)).toBe(1)
    expect(t.houses).toBe(2)
  })

  test('no shortage with four houses left', () => {
    const s = table(['a', 'b', 'c'])
    own(s, 'a', [1, 3])
    own(s, 'b', [6, 8, 9])
    soakHouses(s, 28)
    const t = act(s, 'a', { type: 'build', tile: 1 })
    expect(t.auction).toBeNull()
    expect(t.houses).toBe(3)
  })

  test('the winner pays their bid and the building lands on their own street', () => {
    let s = short()
    s = act(s, 'a', { type: 'build', tile: 1 })
    s = act(s, 'a', { type: 'bid', amount: 50 })
    s = act(s, 'b', { type: 'bid', amount: 70 })
    const before = s
    s = act(s, 'a', { type: 'bidPass' })
    expect(s.auction).toBeNull()
    expect(cashOf(s, 'b')).toBe(1430)
    expect(cashOf(s, 'a')).toBe(1500)
    // Their highest rent of their lowest legal streets: the third of the water.
    expect(levelOf(s, 9)).toBe(1)
    expect(s.houses).toBe(2)
    expect(since(before, s).map((e) => e.k)).toEqual(['bidPass', 'auctionWon', 'cash', 'level'])
    expect(since(before, s).at(-1)).toMatchObject({ why: 'auction', tile: 9, level: 1, was: 0 })
    expect(s.step).toBe('roll')
  })

  test('nobody bids: nothing built, the box keeps it', () => {
    let s = short()
    s = act(s, 'a', { type: 'build', tile: 1 })
    s = tick(s, s.auction?.until ?? 0)
    expect(s.houses).toBe(3)
    expect(levelOf(s, 1)).toBe(0)
  })

  test('the last hotels go the same way, and a bid won lands the hotel', () => {
    let s = table(['a', 'b'])
    own(s, 'a', [1, 3], 4)
    own(s, 'b', [37, 39], 4)
    soakHotels(s, 11)
    s = act(s, 'a', { type: 'build', tile: 1 })
    expect(s.auction).toMatchObject({ lot: { kind: 'hotel', group: 'souq' }, min: 50, bidders: ['a', 'b'] })
    s = act(s, 'a', { type: 'bid', amount: 60 })
    s = act(s, 'b', { type: 'bidPass' })
    expect(s.hotels).toBe(0)
    expect(levelOf(s, 3) + levelOf(s, 1)).toBe(9)
    expect(cashOf(s, 'a')).toBe(1440)
  })

  test('while another auction runs a shortage build must wait', () => {
    let s = short()
    s = act(s, 'a', { type: 'build', tile: 1 })
    expect(refusal(s, 'b', { type: 'build', tile: 6 })).toContain('انتظر')
  })
})

describe('selling', () => {
  test('half the cost back, the highest level first', () => {
    let s = table(['a', 'b'])
    own(s, 'a', [1], 2)
    own(s, 'a', [3], 1)
    expect(refusal(s, 'a', { type: 'sell', tile: 3 })).toContain('بالتساوي')
    expect(viewOf(s, 'a').can.sell).toEqual([1])
    const before = s
    s = act(s, 'a', { type: 'sell', tile: 1 })
    expect(levelOf(s, 1)).toBe(1)
    expect(cashOf(s, 'a')).toBe(1525)
    expect(kinds(before, s)).toEqual(['level', 'cash'])
    expect(s.houses).toBe(30)
    expect(refusal(table(['a', 'b']), 'a', { type: 'sell', tile: 1 })).toBe('هذا مو ملكك')
  })

  test('a hotel becomes four houses from the supply, half the cost back', () => {
    let s = table(['a', 'b'])
    own(s, 'a', [1, 3], 5)
    s = act(s, 'a', { type: 'sell', tile: 1 })
    expect(levelOf(s, 1)).toBe(4)
    expect(s.hotels).toBe(11)
    expect(s.houses).toBe(28)
    expect(cashOf(s, 'a')).toBe(1525)
  })

  test('a short supply: it drops to what the supply gives, half paid per building given back', () => {
    let s = table(['a', 'b'])
    own(s, 'a', [1, 3], 5)
    soakHouses(s, 30)
    const before = s
    s = act(s, 'a', { type: 'sell', tile: 1 })
    expect(levelOf(s, 1)).toBe(2)
    expect(s.houses).toBe(0)
    expect(cashOf(s, 'a')).toBe(1500 + 25 * 3)
    expect(since(before, s)[0]).toEqual({ k: 'level', tile: 1, owner: 'a', level: 2, was: 5, why: 'sell' })
    // The even rule corrects itself: only the highest may sell, and the lowest may rise.
    expect(refusal(s, 'a', { type: 'sell', tile: 1 })).toContain('بالتساوي')
    expect(viewOf(s, 'a').can.sell).toEqual([3])
    expect(viewOf(s, 'a').can.build).toEqual([])
    s = act(s, 'a', { type: 'sell', tile: 3 })
    expect(levelOf(s, 3)).toBe(0)
    expect(viewOf(s, 'a').can.sell).toEqual([1])
  })

  test('an empty box: all the way to bare ground', () => {
    let s = table(['a', 'b'])
    own(s, 'a', [1, 3], 5)
    soakHouses(s, 32)
    s = act(s, 'a', { type: 'sell', tile: 3 })
    expect(levelOf(s, 3)).toBe(0)
    expect(cashOf(s, 'a')).toBe(1500 + 25 * 5)
  })
})

describe('mortgages', () => {
  test('pay half the price; rent stops; every building in the group must go first', () => {
    let s = table(['a', 'b'])
    own(s, 'a', [1], 1)
    own(s, 'a', [3])
    expect(refusal(s, 'a', { type: 'mortgage', tile: 3 })).toContain('البنايات')
    s = act(s, 'a', { type: 'sell', tile: 1 })
    const before = s
    s = act(s, 'a', { type: 'mortgage', tile: 3 })
    expect(s.tiles[3]?.mortgaged).toBe(true)
    expect(cashOf(s, 'a')).toBe(1525 + 30)
    expect(kinds(before, s)).toEqual(['mortgaged', 'cash'])
    expect(refusal(s, 'a', { type: 'mortgage', tile: 3 })).toContain('مرهون')
  })

  test('lifting it costs the mortgage and a tenth, rounded up', () => {
    let s = table(['a', 'b'])
    own(s, 'a', [1], 0, true) // 30 → 33
    own(s, 'a', [37], 0, true) // 175 → 193
    s = act(s, 'a', { type: 'unmortgage', tile: 1 })
    expect(cashOf(s, 'a')).toBe(1467)
    expect(s.tiles[1]?.mortgaged).toBe(false)
    s = act(s, 'a', { type: 'unmortgage', tile: 37 })
    expect(cashOf(s, 'a')).toBe(1467 - 193)
    expect(refusal(s, 'a', { type: 'unmortgage', tile: 37 })).toBe('مو مرهون')
    const poor = table(['a', 'b'], { cash: { a: 32 } })
    own(poor, 'a', [1], 0, true)
    expect(refusal(poor, 'a', { type: 'unmortgage', tile: 1 })).toBe('ما عندك فلوس كافية')
    expect(viewOf(poor, 'a').can.unmortgage).toEqual([])
  })
})

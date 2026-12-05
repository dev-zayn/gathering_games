import { describe, expect, test } from 'bun:test'
import {
  blocked,
  endsOf,
  fullSet,
  handSize,
  openerOf,
  place,
  playsOf,
  scoreRound,
  type Chain,
  type Tile,
} from '../shared/domino'

const chain = (first: Tile, left: Tile[] = [], right: Tile[] = []): Chain => ({ first, left, right })

describe('the set and the deal', () => {
  test('28 different tiles, 0|0 to 6|6, 168 pips in all', () => {
    const set = fullSet()
    expect(set).toHaveLength(28)
    expect(new Set(set.map((t) => `${String(t[0])}${String(t[1])}`)).size).toBe(28)
    expect(set.reduce((n, t) => n + t[0] + t[1], 0)).toBe(168)
  })

  test('seven each, but five each when three or four draw', () => {
    expect(handSize(2, 'draw')).toBe(7)
    expect(handSize(3, 'draw')).toBe(5)
    expect(handSize(4, 'draw')).toBe(5)
    expect(handSize(3, 'block')).toBe(7)
    expect(handSize(4, 'block')).toBe(7)
  })

  test('the highest double opens the first round; then the last winner leads with any tile', () => {
    expect(openerOf([[[1, 2], [5, 5]], [[6, 4], [3, 3]]], null)).toEqual({ seat: 0, tile: [5, 5] })
    expect(openerOf([[[0, 0]], [[6, 5]]], null)).toEqual({ seat: 0, tile: [0, 0] })
    // No double dealt: the heaviest tile, then the higher half.
    expect(openerOf([[[1, 2], [4, 5]], [[6, 3], [0, 1]]], null)).toEqual({ seat: 1, tile: [6, 3] })
    expect(openerOf([[[6, 6]], [[1, 1]]], 1)).toEqual({ seat: 1, tile: null })
  })
})

describe('laying tiles', () => {
  test('the first tile lies as it is played; an arm takes a tile turned to match', () => {
    const c1 = place({ first: null, left: [], right: [] }, [3, 5], 'right')
    expect(c1).toEqual(chain([3, 5]))
    if (!c1) throw new Error('no chain')
    expect(endsOf(c1)).toEqual({ left: 3, right: 5 })
    const c2 = place(c1, [5, 1], 'right')
    expect(c2?.right).toEqual([[5, 1]])
    const c3 = c2 && place(c2, [6, 3], 'left')
    expect(c3?.left).toEqual([[3, 6]])
    expect(c3 && endsOf(c3)).toEqual({ left: 6, right: 1 })
    expect(c3 && place(c3, [2, 2], 'left')).toBeNull()
  })

  test('a tile that fits both ends is two plays; one when both ends come out the same', () => {
    const c = chain([3, 5])
    expect(playsOf(c, [[3, 5], [1, 2]])).toEqual([
      { tile: [3, 5], end: 'left' },
      { tile: [3, 5], end: 'right' },
    ])
    const same = chain([4, 4], [[4, 2]], [])
    // Ends 2 and 4: [2|4] fits both, two different outcomes.
    expect(playsOf(same, [[2, 4]])).toHaveLength(2)
    const twins = chain([4, 4])
    expect(playsOf(twins, [[4, 1]])).toEqual([{ tile: [4, 1], end: 'right' }])
  })

  test('the opening tile, when one is due, is the only play', () => {
    expect(playsOf({ first: null, left: [], right: [] }, [[1, 2], [6, 6], [3, 4]], [6, 6])).toEqual([{ tile: [6, 6], end: 'right' }])
    expect(playsOf({ first: null, left: [], right: [] }, [[1, 2], [3, 4]])).toHaveLength(2)
  })

  test('blocked: nobody fits and nothing to draw', () => {
    const c = chain([6, 6], [[6, 1]], [[6, 1]])
    expect(blocked(c, [[[2, 3]], [[4, 5]]], 0, 'draw')).toBe(true)
    expect(blocked(c, [[[2, 3]], [[4, 5]]], 3, 'draw')).toBe(false)
    expect(blocked(c, [[[2, 3]], [[4, 5]]], 3, 'block')).toBe(true)
    expect(blocked(c, [[[2, 3]], [[1, 5]]], 0, 'draw')).toBe(false)
  })
})

describe('what a round is worth', () => {
  test('out: the winner takes every other hand', () => {
    const r = scoreRound([[], [[6, 6], [1, 2]], [[0, 4]]], 0, false)
    expect(r).toMatchObject({ winner: 0, blocked: false, points: 19, pips: [0, 15, 4] })
  })

  test('blocked: the fewest pips win the rest; a tie scores nothing', () => {
    expect(scoreRound([[[1, 1]], [[6, 5]], [[3, 0]]], null, false)).toMatchObject({ winner: 0, blocked: true, points: 14 })
    expect(scoreRound([[[1, 2]], [[3, 0]], [[6, 6]]], null, false)).toMatchObject({ winner: null, blocked: true, points: 0 })
  })

  test('teams: the other team\'s hands, a blocked round on the two hands together', () => {
    // Seat 2 went out: team 0 takes seats 1 and 3, not its partner's.
    expect(scoreRound([[[5, 5]], [[1, 1]], [], [[2, 3]]], 2, true)).toMatchObject({ winner: 2, points: 7 })
    // Blocked: team 0 holds 4 + 6 = 10, team 1 holds 12 + 1 = 13; seat 0 (the lighter partner) wins 13.
    expect(scoreRound([[[2, 2]], [[6, 6]], [[3, 3]], [[0, 1]]], null, true)).toMatchObject({ winner: 0, blocked: true, points: 13 })
  })
})

// The hands: what played cards make, the cards that score (in the order
// played), and what they contain for the charms that ask.

import { describe, expect, test } from 'bun:test'
import { HAND_TYPES, contains, evaluate } from '../shared/run'
import type { Card, HandType, Rank, Suit } from '../shared/run'
import { card } from './run-helpers'

/** Cards from short names: 'Ks' = K of sun, '10m', 'Ah', … (s sun, m moon, t star, p spade). */
function hand(...names: string[]): Card[] {
  const suits: Record<string, Suit> = { s: 'heart', m: 'diamond', t: 'club', p: 'spade' }
  const ranks: Record<string, Rank> = { J: 11, Q: 12, K: 13, A: 14 }
  return names.map((n, i) => {
    const r = n.slice(0, -1)
    const suit = suits[n.slice(-1)]
    const rank = ranks[r] ?? (Number(r) as Rank)
    if (!suit) throw new Error(n)
    return card(i + 1, rank, suit)
  })
}

const kind = (...names: string[]): HandType => evaluate(hand(...names)).hand

describe('evaluate', () => {
  test.each<[HandType, string[], number[]]>([
    ['high', ['As', '9m', '4t', '2p', 'Jm'], [1]],
    ['high', ['3s'], [1]],
    ['pair', ['9s', '2m', '9t'], [1, 3]],
    ['twoPair', ['9s', '2m', '9t', 'Kp', '2s'], [1, 2, 3, 5]],
    ['three', ['7s', '7m', 'Kt', '7p'], [1, 2, 4]],
    ['straight', ['5s', '6m', '7t', '8p', '9s'], [1, 2, 3, 4, 5]],
    ['flush', ['2s', '9s', 'Js', '4s', 'Ks'], [1, 2, 3, 4, 5]],
    ['fullHouse', ['Qs', '3m', 'Qt', '3p', 'Qm'], [1, 2, 3, 4, 5]],
    ['four', ['8s', '8m', 'At', '8p', '8t'], [1, 2, 4, 5]],
    ['straightFlush', ['9t', 'Kt', 'Jt', 'Qt', '10t'], [1, 2, 3, 4, 5]],
    ['five', ['4s', '4m', '4t', '4p', '4s'], [1, 2, 3, 4, 5]],
  ])('%s', (type, names, scoring) => {
    expect(evaluate(hand(...names))).toEqual({ hand: type, scoring })
  })

  test('the scoring cards keep the order they were played in', () => {
    const cards = [card(30, 13, 'heart'), card(10, 2, 'diamond'), card(20, 13, 'club')]
    expect(evaluate(cards).scoring).toEqual([30, 20])
    expect(evaluate([...cards].reverse()).scoring).toEqual([20, 30])
  })

  test('straights: the wheel and ace high, never around the corner', () => {
    expect(kind('As', '2m', '3t', '4p', '5s')).toBe('straight')
    expect(kind('10s', 'Jm', 'Qt', 'Kp', 'As')).toBe('straight')
    expect(kind('Qs', 'Km', 'At', '2p', '3s')).toBe('high')
    expect(kind('Js', 'Qm', 'Kt', 'Ap', '2s')).toBe('high')
    expect(kind('As', '2s', '3s', '4s', '5s')).toBe('straightFlush')
  })

  test('a straight or a flush needs five cards', () => {
    expect(kind('5s', '6m', '7t', '8p')).toBe('high')
    expect(kind('2s', '9s', 'Js', '4s')).toBe('high')
    expect(kind('5s', '6m', '7t', '8p', '8s')).toBe('pair')
  })

  test('five of a rank in one suit is a five', () => {
    expect(kind('Ks', 'Ks', 'Ks', 'Ks', 'Ks')).toBe('five')
  })

  test('nothing played is a high card with nothing scoring', () => {
    expect(evaluate([])).toEqual({ hand: 'high', scoring: [] })
  })
})

describe('contains', () => {
  const has = (...names: string[]): HandType[] => HAND_TYPES.filter((t) => contains(hand(...names)).has(t))

  test.each<[string[], HandType[]]>([
    [['As'], ['high']],
    [['9s', '9m', '2t'], ['high', 'pair']],
    [['9s', '9m', '2t', '2p'], ['high', 'pair', 'twoPair']],
    [['9s', '9m', '9t'], ['high', 'pair', 'three']],
    [['Qs', 'Qm', 'Qt', '3p', '3m'], ['high', 'pair', 'twoPair', 'three', 'fullHouse']],
    [['8s', '8m', '8t', '8p', 'As'], ['high', 'pair', 'three', 'four']],
    [['4s', '4m', '4t', '4p', '4s'], ['high', 'pair', 'three', 'four', 'five']],
    [['5s', '6m', '7t', '8p', '9s'], ['high', 'straight']],
    [['2s', '9s', 'Js', '4s', 'Ks'], ['high', 'flush']],
    [['9t', 'Kt', 'Jt', 'Qt', '10t'], ['high', 'straight', 'flush', 'straightFlush']],
  ])('%j', (names, shapes) => {
    expect(has(...names)).toEqual(shapes)
  })

  test('nothing played contains nothing', () => {
    expect(contains([]).size).toBe(0)
  })
})

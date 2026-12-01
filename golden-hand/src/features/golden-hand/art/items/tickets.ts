// A ticket in pixels (24 × 24): cream admission stock with its corners bitten,
// a gold line, a stub with a star behind a perforation, and a black window with
// the hand it raises in tiny cards.

import type { HandType } from '@shared/run/types'
import { fill, grid, plot, rowsOf, stamp, type Grid } from '../pixel'

/** A tiny card: 3 × 4 (or 2 × 4 in a hand of five), cream, the pip in `p`. */
const mini = (pip: string, narrow: boolean): readonly string[] => (narrow ? ['cc', `${pip}c`, 'cc', 'CC'] : ['ccC', `c${pip}C`, 'ccC', 'CCC'])
const BIG_CARD = ['ccccC', 'ccicC', 'ciiiC', 'ccicC', 'cciCC', 'CCCCC']

const five = (pips: string, rows: (i: number) => number): (readonly [number, number, string])[] =>
  Array.from({ length: pips.length }, (_, i) => [7 + i * 3, rows(i), pips.charAt(i)] as const)

/** Each hand: its cards' left columns, rows and pips. */
const HANDS: Readonly<Record<HandType, readonly (readonly [number, number, string])[]>> = {
  high: [],
  pair: [[10, 10, 'r'], [14, 10, 'i']],
  twoPair: [[6, 10, 'r'], [10, 10, 'i'], [15, 10, 'r'], [19, 10, 'i']],
  three: [[8, 10, 'r'], [12, 10, 'i'], [16, 10, 'r']],
  straight: five('ririr', (i) => 12 - i),
  flush: five('rrrrr', () => 10),
  fullHouse: [[6, 10, 'r'], [9, 10, 'i'], [12, 10, 'r'], [17, 10, 'i'], [20, 10, 'r']],
  four: [[6, 10, 'r'], [10, 10, 'i'], [14, 10, 'r'], [18, 10, 'i']],
  straightFlush: five('iiiii', (i) => 12 - i),
  five: five('rirri', () => 11),
}

function body(g: Grid): void {
  const inside = (x: number, y: number) => y >= 5 && y <= 18 && !((x === 0 || x === 23) && (y === 5 || y === 18))
  fill(g, 'c', inside)
  fill(g, 'd', (x, y) => inside(x, y) && (x === 0 || x === 23 || y === 5 || y === 18))
  for (const [x, y] of [[1, 6], [22, 6], [1, 17], [22, 17]] as const) plot(g, x, y, 'd')
  for (let x = 6; x <= 21; x++) {
    plot(g, x, 6, 'g')
    plot(g, x, 17, 'g')
  }
  for (let y = 6; y <= 17; y += 2) plot(g, 4, y, 'd')
  stamp(g, ['.g.', 'gGg', '.g.'], 1, 10)
  fill(g, 'K', (x, y) => x >= 6 && x <= 21 && y >= 8 && y <= 15)
}

const built = new Map<HandType, readonly string[]>()

export function ticketRows(hand: HandType): readonly string[] {
  const known = built.get(hand)
  if (known) return known
  const g = grid(24, 24)
  body(g)
  if (hand === 'high') stamp(g, BIG_CARD, 11, 9)
  const narrow = HANDS[hand].length === 5
  for (const [x, y, pip] of HANDS[hand]) stamp(g, mini(pip, narrow), x, y)
  if (hand === 'five') stamp(g, ['.G.', 'GGG', '.G.'], 12, 8)
  const rows = rowsOf(g)
  built.set(hand, rows)
  return rows
}

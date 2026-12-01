// Where things sit on a card's face (viewBox 0 0 100 140). The hand overlaps cards
// with the left part of each hidden under its neighbour (RTL), so the main index is
// top-RIGHT and what must show (a finish's badge, the curse's seal) stays right of x 55.
import type { Rank } from '@shared/run/types'

export const CARD_W = 100
export const CARD_H = 140

/** A rank's label in the corners. */
export const RANK_LABEL: Record<Rank, string> = {
  2: '2',
  3: '3',
  4: '4',
  5: '5',
  6: '6',
  7: '7',
  8: '8',
  9: '9',
  10: '10',
  11: 'J',
  12: 'Q',
  13: 'K',
  14: 'A',
}

/** The corner index: the rank's centre x and baseline, its size; the mark's box below it. */
export const INDEX = { x: 84, baseline: 31, size: 27, glyph: { x: 73.5, y: 34, size: 21 } } as const

/** The middle column the pips and figures keep to, clear of both indices. */
export const MID = 49

// Pip rows and columns.
const L = 36
const R = 62
const T = 25
const B = 113
const C = (T + B) / 2
const third = (B - T) / 3

type Pip = readonly [number, number]

/** The pips of 2–10 (their centres) and their size. */
export const PIPS: Record<2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10, { size: number; at: readonly Pip[] }> = {
  2: { size: 25, at: [[MID, T + 2], [MID, B - 2]] },
  3: { size: 24, at: [[MID, T], [MID, C], [MID, B]] },
  4: { size: 21, at: [[L, T], [R, T], [L, B], [R, B]] },
  5: { size: 21, at: [[L, T], [R, T], [MID, C], [L, B], [R, B]] },
  6: { size: 20, at: [[L, T], [R, T], [L, C], [R, C], [L, B], [R, B]] },
  7: { size: 20, at: [[L, T], [R, T], [MID, (T + C) / 2], [L, C], [R, C], [L, B], [R, B]] },
  8: { size: 19, at: [[L, T], [R, T], [MID, (T + C) / 2], [L, C], [R, C], [MID, (C + B) / 2], [L, B], [R, B]] },
  9: {
    size: 18,
    at: [[L, T], [R, T], [L, T + third], [R, T + third], [MID, C], [L, B - third], [R, B - third], [L, B], [R, B]],
  },
  10: {
    size: 17,
    at: [
      [L, T], [R, T], [MID, T + third / 2], [L, T + third], [R, T + third],
      [L, B - third], [R, B - third], [MID, B - third / 2], [L, B], [R, B],
    ],
  },
}

/** Where a finish's badge sits (right edge, under the index) and where the curse's seal is pressed. */
export const BADGE = { x: 86, y: 66, r: 7.6 } as const
export const SILENCE = { x: 70, y: 92, r: 14 } as const

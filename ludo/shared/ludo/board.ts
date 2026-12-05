// The board's geometry (RULES.md, "The board"): a 15 × 15 cross, the 52-square
// track, each colour's yard, start square, home column and the centre. Squares are
// (row, col) from the top left with red's yard there; a phone turns the picture so its
// own colour sits at the bottom left (`turn`), never the rules.

import type { Colour, Progress } from './types'

export const SIZE = 15
export const TRACK = 52
/** The last track square before a colour's home column, the column's five, then home. */
export const LAST_TRACK = 50
export const HOME = 56
export const YARD = -1

export interface Square {
  r: number
  c: number
}

const sq = (r: number, c: number): Square => ({ r, c })

/** The track clockwise from red's start square. */
export const TRACK_SQUARES: readonly Square[] = (() => {
  const out: Square[] = []
  const run = (r0: number, c0: number, dr: number, dc: number, n: number) => {
    for (let i = 0; i < n; i++) out.push(sq(r0 + dr * i, c0 + dc * i))
  }
  run(6, 1, 0, 1, 5) // red's arm, along the top of the left arm
  run(5, 6, -1, 0, 6) // up the top arm's left side
  out.push(sq(0, 7))
  run(0, 8, 1, 0, 6) // down the top arm's right side
  run(6, 9, 0, 1, 6) // along the right arm's top
  out.push(sq(7, 14))
  run(8, 14, 0, -1, 6) // back along the right arm's bottom
  run(9, 8, 1, 0, 6) // down the bottom arm's right side
  out.push(sq(14, 7))
  run(14, 6, -1, 0, 6) // up the bottom arm's left side
  run(8, 5, 0, -1, 6) // along the left arm's bottom
  out.push(sq(7, 0), sq(6, 0))
  return out
})()

/** Each colour's start square on the track. */
export const START: Readonly<Record<Colour, number>> = { 0: 0, 1: 13, 2: 26, 3: 39 }

/** The safe squares: the four starts and a star eight on from each. */
export const SAFE: ReadonlySet<number> = new Set([0, 13, 26, 39, 8, 21, 34, 47])

/** The track square a colour's pawn stands on, or null off the track (yard, home column, home). */
export function trackOf(colour: Colour, p: Progress): number | null {
  if (p < 0 || p > LAST_TRACK) return null
  return (START[colour] + p) % TRACK
}

/** Each colour's home column, from its entry to the centre's edge. */
const COLUMN: Readonly<Record<Colour, readonly Square[]>> = {
  0: [1, 2, 3, 4, 5].map((c) => sq(7, c)),
  1: [1, 2, 3, 4, 5].map((r) => sq(r, 7)),
  2: [13, 12, 11, 10, 9].map((c) => sq(7, c)),
  3: [13, 12, 11, 10, 9].map((r) => sq(r, 7)),
}

/** Where a colour's pawns stand in its yard, by pawn. */
const YARD_SPOTS: Readonly<Record<Colour, readonly Square[]>> = {
  0: [sq(1.5, 1.5), sq(1.5, 3.5), sq(3.5, 1.5), sq(3.5, 3.5)],
  1: [sq(1.5, 10.5), sq(1.5, 12.5), sq(3.5, 10.5), sq(3.5, 12.5)],
  2: [sq(10.5, 10.5), sq(10.5, 12.5), sq(12.5, 10.5), sq(12.5, 12.5)],
  3: [sq(10.5, 1.5), sq(10.5, 3.5), sq(12.5, 1.5), sq(12.5, 3.5)],
}

/** Where a colour's pawns gather at home: its triangle of the centre. */
const HOME_SPOT: Readonly<Record<Colour, Square>> = {
  0: sq(7, 6),
  1: sq(6, 7),
  2: sq(7, 8),
  3: sq(8, 7),
}

/** The square (its top left, in squares; yards and home are fractional) a pawn stands on. */
export function squareOf(colour: Colour, p: Progress, pawn: number): Square {
  if (p < 0) return YARD_SPOTS[colour][pawn] ?? sq(0, 0)
  if (p <= LAST_TRACK) return TRACK_SQUARES[trackOf(colour, p) ?? 0] ?? sq(0, 0)
  if (p < HOME) return COLUMN[colour][p - LAST_TRACK - 1] ?? sq(7, 7)
  return HOME_SPOT[colour]
}

export const columnOf = (colour: Colour): readonly Square[] => COLUMN[colour]

/** The colour whose yard is drawn in this corner of the unturned board. */
export const yardBox = (colour: Colour): Square => [sq(0, 0), sq(0, 9), sq(9, 9), sq(9, 0)][colour] ?? sq(0, 0)

/** Quarter turns (anticlockwise) that put a colour's yard at the bottom left. */
export const turnsFor = (colour: Colour): number => (colour + 1) % 4

/**
 * A point of the board (in squares, its top left) after `k` anticlockwise quarter
 * turns. `w` is the width of what stands there (a square: 1), so a box keeps its corner.
 */
export function turn(p: Square, k: number, w = 1): Square {
  let { r, c } = p
  for (let i = 0; i < ((k % 4) + 4) % 4; i++) {
    const nr = SIZE - w - c
    c = r
    r = nr
  }
  return { r, c }
}

/** The colours `n` seats take, clockwise from `from`: two sit opposite. */
export function coloursFor(n: number, from: Colour): Colour[] {
  const set = n === 2 ? [0, 2] : n === 3 ? [0, 1, 2] : [0, 1, 2, 3]
  return set.map((c) => ((c + from) % 4) as Colour)
}

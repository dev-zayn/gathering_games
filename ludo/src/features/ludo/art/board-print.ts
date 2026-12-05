import { COLOURS, columnOf, SAFE, START, TRACK_SQUARES, yardBox, type Colour, type Square } from '@shared/ludo'
import { CARD, TONES } from './palette'

// What the board's card has printed on it, worked out once from the rules' geometry
// (shared/ludo/board.ts), in tenths of a square: the board is 150 × 150.

export const U = 10

export interface Cell {
  x: number
  y: number
  fill: string
}

const at = (s: Square) => ({ x: s.c * U, y: s.r * U })

const startOf = (i: number): Colour | null => COLOURS.find((c) => START[c] === i) ?? null

/** Every square of the cross: the track (a start in its colour), then the home columns. */
export const CELLS: readonly Cell[] = [
  ...TRACK_SQUARES.map((s, i) => {
    const c = startOf(i)
    return { ...at(s), fill: c === null ? CARD : TONES[c].base }
  }),
  ...COLOURS.flatMap((c) => columnOf(c).map((s) => ({ ...at(s), fill: TONES[c].base }))),
]

/** The safe squares' stars: white on a start, inked on the card elsewhere. */
export const STARS: readonly { x: number; y: number; onColour: boolean }[] = [...SAFE].map((i) => {
  const s = TRACK_SQUARES[i] ?? { r: 0, c: 0 }
  return { x: s.c * U + U / 2, y: s.r * U + U / 2, onColour: startOf(i) !== null }
})

/** The yards: each colour's corner box. */
export const YARDS: readonly { colour: Colour; x: number; y: number }[] = COLOURS.map((colour) => ({ colour, ...at(yardBox(colour)) }))

/** The arrow on each arm's tip, pointing into its colour's home column (degrees, from pointing right). */
export const ARROWS: readonly { colour: Colour; x: number; y: number; deg: number }[] = COLOURS.map((colour) => {
  const first = columnOf(colour)[0] ?? { r: 7, c: 7 }
  const tip = { r: first.r - Math.sign(7 - first.r), c: first.c - Math.sign(7 - first.c) }
  const deg = first.c > tip.c ? 0 : first.r > tip.r ? 90 : first.c < tip.c ? 180 : 270
  return { colour, x: tip.c * U + U / 2, y: tip.r * U + U / 2, deg }
})

/** The centre's four triangles, each colour's pointing in from its column. */
export const HOMES: readonly { colour: Colour; points: string }[] = [
  { colour: 0, points: '60,60 60,90 75,75' },
  { colour: 1, points: '60,60 90,60 75,75' },
  { colour: 2, points: '90,60 90,90 75,75' },
  { colour: 3, points: '60,90 90,90 75,75' },
]

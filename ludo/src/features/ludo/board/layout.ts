import { HOME, SIZE, squareOf, turn, type Colour, type Progress } from '@shared/ludo'

// Where each pawn stands on this phone's turned board, as fractions of the board, with
// the pawns sharing a square drawn side by side, smaller.

export interface Token {
  seat: number
  pawn: number
  colour: Colour
  progress: Progress
  /** The pawn's foot, 0 to 1 across and down the board. */
  x: number
  y: number
  scale: number
}

/** Offsets in squares, and the scale, for pawns sharing a square. */
const STACKS: readonly { at: readonly (readonly [number, number])[]; scale: number }[] = [
  { at: [[0, 0]], scale: 1 },
  {
    at: [
      [-0.2, 0.06],
      [0.2, -0.06],
    ],
    scale: 0.8,
  },
  {
    at: [
      [-0.22, 0.12],
      [0.22, 0.12],
      [0, -0.16],
    ],
    scale: 0.72,
  },
  {
    at: [
      [-0.2, -0.18],
      [0.2, -0.18],
      [-0.2, 0.2],
      [0.2, 0.2],
    ],
    scale: 0.66,
  },
]

export interface Seating {
  colour: Colour
  pawns: readonly Progress[]
  out: boolean
}

/** The point (in squares) at the middle of a pawn's square on this phone's board. */
export function pointOf(colour: Colour, p: Progress, pawn: number, turns: number): { r: number; c: number } {
  const s = turn(squareOf(colour, p, pawn), turns)
  return { r: s.r + 0.5, c: s.c + 0.5 }
}

export function tokensOf(seats: readonly Seating[], turns: number): Token[] {
  const groups = new Map<string, Token[]>()
  seats.forEach((seat, i) => {
    if (seat.out) return
    seat.pawns.forEach((p, pawn) => {
      const { r, c } = pointOf(seat.colour, p, pawn, turns)
      const key = `${r.toFixed(2)},${c.toFixed(2)}`
      const t: Token = { seat: i, pawn, colour: seat.colour, progress: p, x: c / SIZE, y: r / SIZE, scale: 1 }
      groups.set(key, [...(groups.get(key) ?? []), t])
    })
  })
  const out: Token[] = []
  for (const group of groups.values()) {
    const stack = STACKS[Math.min(group.length, STACKS.length) - 1] ?? STACKS[0]
    if (!stack) continue
    group.forEach((t, i) => {
      const [dx, dy] = stack.at[i % stack.at.length] ?? [0, 0]
      out.push({ ...t, x: t.x + dx / SIZE, y: t.y + dy / SIZE, scale: t.progress >= HOME ? stack.scale * 0.85 : stack.scale })
    })
  }
  return out
}

// Cuneiform for an inscribed card: rows of small wedges, a head and a tail each.
import { n } from '../geom'

/** One wedge: its head (a triangle `h` half-wide) at x, y, its tail running `len` right, or down when `down`. */
export function wedge(x: number, y: number, len: number, down = false, h = 2): string {
  const head = h * 1.7
  const tail = h * 0.25
  if (down) return `M${n(x - h)} ${n(y)}L${n(x + h)} ${n(y)}L${n(x + tail)} ${n(y + head)}L${n(x + tail)} ${n(y + len)}L${n(x - tail)} ${n(y + len)}L${n(x - tail)} ${n(y + head)}Z`
  return `M${n(x)} ${n(y - h)}L${n(x)} ${n(y + h)}L${n(x + head)} ${n(y + tail)}L${n(x + len)} ${n(y + tail)}L${n(x + len)} ${n(y - tail)}L${n(x + head)} ${n(y - tail)}Z`
}

// A fixed hand of signs, row by row (the same on every inscribed card).
const SIGNS: readonly (readonly [number, number, number, boolean])[] = []
const rows = [16, 30, 44, 58, 72, 86, 100, 114, 128]
const pattern: readonly (readonly [number, number, boolean])[] = [
  [0, 9, false],
  [12, 7, true],
  [16, 7, true],
  [24, 10, false],
  [38, 8, true],
  [44, 9, false],
  [58, 7, true],
  [62, 11, false],
  [76, 7, true],
]
rows.forEach((y, r) => {
  for (const [dx, len, down] of pattern) {
    const x = 10 + ((dx + r * 17) % 80)
    ;(SIGNS as (readonly [number, number, number, boolean])[]).push([x, down ? y - 5 : y, len, down])
  }
})

/** Every wedge of the inscription, as one path. */
export const INSCRIPTION = SIGNS.map(([x, y, len, down]) => wedge(x, y, len, down)).join('')

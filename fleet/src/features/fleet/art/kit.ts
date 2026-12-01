// The drawing kit every picture shares: numbers rounded for the markup, paths from
// points, shapes mirrored about their long axis (a hull, a wing), stars, bursts and
// arcs, and the ink line. Angles are degrees clockwise from straight up.
import { P } from './palette'

export type Pt = readonly [number, number]

/** A number for the markup: two decimals at most. */
export const num = (v: number): string => String(Math.round(v * 100) / 100)

const at = ([x, y]: Pt): string => `${num(x)} ${num(y)}`

/** An open line through the points. */
export const open = (pts: readonly Pt[]): string => pts.map((p, i) => (i === 0 ? 'M' : 'L') + at(p)).join('')

/** A closed polygon through the points. */
export const poly = (pts: readonly Pt[]): string => `${open(pts)}Z`

/** `n` points along a quadratic curve from `a` (left out) through control `c` to `b`. */
export function curve(a: Pt, c: Pt, b: Pt, n = 6): Pt[] {
  const out: Pt[] = []
  for (let i = 1; i <= n; i++) {
    const t = i / n
    const u = 1 - t
    out.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]])
  }
  return out
}

const flip = ([x, y]: Pt, axis: number): Pt => [x, 2 * axis - y]

/** A shape mirrored about y = axis, from its upper outline traced left to right. */
export const mirror = (half: readonly Pt[], axis = 50): string => poly([...half, ...half.map((p) => flip(p, axis)).reverse()])

/** That shape's lower half: the side away from the light. */
export function underside(half: readonly Pt[], axis = 50): string {
  const first = half[0]
  const last = half[half.length - 1]
  if (!first || !last) return ''
  return poly([[first[0], axis], [last[0], axis], ...half.map((p) => flip(p, axis)).reverse()])
}

/** A lit band `t` deep along that shape's upper outline. */
export const litEdge = (half: readonly Pt[], t: number, axis = 50): string =>
  poly([...half, ...half.map(([x, y]): Pt => [x, Math.min(y + t, axis)]).reverse()])

/** A rectangle as path data. */
export const rect = (x: number, y: number, w: number, h: number): string => `M${num(x)} ${num(y)}h${num(w)}v${num(h)}h${num(-w)}Z`

/** A circle as path data. */
export const circle = (cx: number, cy: number, r: number): string =>
  `M${num(cx - r)} ${num(cy)}a${num(r)} ${num(r)} 0 1 0 ${num(2 * r)} 0a${num(r)} ${num(r)} 0 1 0 ${num(-2 * r)} 0Z`

/** The point `r` from the centre at angle `deg`. */
export function polar(cx: number, cy: number, r: number, deg: number): Pt {
  const a = (deg * Math.PI) / 180
  return [cx + r * Math.sin(a), cy - r * Math.cos(a)]
}

const pick = (v: number | readonly number[], i: number): number => (typeof v === 'number' ? v : (v[i % v.length] ?? 0))

/** A star of `n` points between `outer` and `inner` radii, its first point at `turn`.
 *  A list of radii is used in turn, point by point, to make a ragged burst. */
export function star(cx: number, cy: number, n: number, outer: number | readonly number[], inner: number | readonly number[], turn = 0): string {
  const pts: Pt[] = []
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 === 0 ? pick(outer, i / 2) : pick(inner, (i - 1) / 2)
    pts.push(polar(cx, cy, r, turn + (i * 180) / n))
  }
  return poly(pts)
}

/** An arc of radius r from angle a to angle b, clockwise. */
export function arc(cx: number, cy: number, r: number, a: number, b: number): string {
  const s = polar(cx, cy, r, a)
  const e = polar(cx, cy, r, b)
  return `M${at(s)}A${num(r)} ${num(r)} 0 ${b - a > 180 ? '1' : '0'} 1 ${at(e)}`
}

/** A pie slice of radius r from angle a to angle b, clockwise. */
export const wedge = (cx: number, cy: number, r: number, a: number, b: number): string => `M${num(cx)} ${num(cy)}L${arc(cx, cy, r, a, b).slice(1)}Z`

/** Every outline: the ink line, round joins and caps. */
export const INK = {
  stroke: P.ink,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const

/** A screw head: a dark dot with a lit slot, for panels and frames. */
export const rivet = (cx: number, cy: number, r = 2.6): { d: string; lit: string } => ({
  d: circle(cx, cy, r),
  lit: circle(cx - r * 0.3, cy - r * 0.3, r * 0.45),
})

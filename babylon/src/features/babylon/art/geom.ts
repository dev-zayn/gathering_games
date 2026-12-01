// Path-data helpers shared by the art: every shape ends as an SVG `d` string.

type Pt = readonly [number, number]

/** A number for path data, two decimals at most. */
export const n = (v: number): string => String(Math.round(v * 100) / 100)

/** Points joined into a path, closed unless `open`. */
export function poly(points: readonly Pt[], open = false): string {
  const d = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${n(x)} ${n(y)}`).join('')
  return open ? d : `${d}Z`
}

/** A circle as path data (two arcs), for anything that takes a `d`. */
export function circle(cx: number, cy: number, r: number): string {
  return ellipse(cx, cy, r, r)
}

/** An ellipse as path data, drawn clockwise like every shape here, so the parts of one
 *  `d` that overlap fill as one (the nonzero rule) instead of cancelling. */
export function ellipse(cx: number, cy: number, rx: number, ry: number): string {
  return `M${n(cx - rx)} ${n(cy)}A${n(rx)} ${n(ry)} 0 1 1 ${n(cx + rx)} ${n(cy)}A${n(rx)} ${n(ry)} 0 1 1 ${n(cx - rx)} ${n(cy)}Z`
}

/** A star of `points` points, the first straight up (turned by `turn` radians). */
export function star(cx: number, cy: number, points: number, outer: number, inner: number, turn = 0): string {
  const pts: Pt[] = []
  for (let i = 0; i < points * 2; i++) {
    const a = -Math.PI / 2 + turn + (i * Math.PI) / points
    const r = i % 2 === 0 ? outer : inner
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)])
  }
  return poly(pts)
}

/** The point at angle `deg` (0 = up, clockwise) and radius `r` from a centre. */
export function polar(cx: number, cy: number, r: number, deg: number): Pt {
  const a = ((deg - 90) * Math.PI) / 180
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
}

/** `count` copies of a shape made by `make(angle)`, turned evenly around a centre. */
export function around(count: number, make: (deg: number) => string): string {
  return Array.from({ length: count }, (_, i) => make((i * 360) / count)).join('')
}

/** A petal (a pointed oval) from a centre outward at angle `deg`: from radius r0 to r1, `w` wide. */
export function petal(cx: number, cy: number, deg: number, r0: number, r1: number, w: number): string {
  const [x0, y0] = polar(cx, cy, r0, deg)
  const [x1, y1] = polar(cx, cy, r1, deg)
  const mid = (r0 + r1) / 2
  const [la, lb] = polar(cx, cy, mid, deg - (w / mid) * (180 / Math.PI))
  const [ra, rb] = polar(cx, cy, mid, deg + (w / mid) * (180 / Math.PI))
  return `M${n(x0)} ${n(y0)}Q${n(la)} ${n(lb)} ${n(x1)} ${n(y1)}Q${n(ra)} ${n(rb)} ${n(x0)} ${n(y0)}Z`
}

/** A rounded rectangle as path data. */
export function rrect(x: number, y: number, w: number, h: number, r: number): string {
  return `M${n(x + r)} ${n(y)}H${n(x + w - r)}Q${n(x + w)} ${n(y)} ${n(x + w)} ${n(y + r)}V${n(y + h - r)}Q${n(x + w)} ${n(y + h)} ${n(x + w - r)} ${n(y + h)}H${n(x + r)}Q${n(x)} ${n(y + h)} ${n(x)} ${n(y + h - r)}V${n(y + r)}Q${n(x)} ${n(y)} ${n(x + r)} ${n(y)}Z`
}

// Shape helpers for the seals' emblems: every one returns path data drawn
// clockwise (the nonzero rule then fills overlaps as one), holes counter-clockwise.
import { circle, n, polar } from '../geom'

type Pt = readonly [number, number]

/** A bar `w` wide from one point to another, its ends square. */
export function bar(x1: number, y1: number, x2: number, y2: number, w: number): string {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1
  const ox = (-(y2 - y1) / len) * (w / 2)
  const oy = ((x2 - x1) / len) * (w / 2)
  const p: Pt[] = [
    [x1 - ox, y1 - oy],
    [x2 - ox, y2 - oy],
    [x2 + ox, y2 + oy],
    [x1 + ox, y1 + oy],
  ]
  return clockwise(p)
}

/** A closed polygon, wound clockwise whatever order its points came in. */
export function clockwise(p: readonly Pt[]): string {
  let area = 0
  p.forEach(([x, y], i) => {
    const [nx, ny] = p[(i + 1) % p.length] ?? p[0] ?? [0, 0]
    area += x * ny - nx * y
  })
  const pts = area < 0 ? [...p].reverse() : p
  return pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${n(x)} ${n(y)}`).join('') + 'Z'
}

/** A circle wound counter-clockwise: inside a clockwise shape of the same `d`, a hole. */
export function hole(cx: number, cy: number, r: number): string {
  return `M${n(cx - r)} ${n(cy)}A${n(r)} ${n(r)} 0 1 0 ${n(cx + r)} ${n(cy)}A${n(r)} ${n(r)} 0 1 0 ${n(cx - r)} ${n(cy)}Z`
}

/** A ring: a disk with a hole. */
export function ring(cx: number, cy: number, outer: number, inner: number): string {
  return circle(cx, cy, outer) + hole(cx, cy, inner)
}

/** A band along a circle's arc, from `deg0` to `deg1` (0 = up, clockwise), `w` wide, round-ended. */
export function arcBand(cx: number, cy: number, r: number, w: number, deg0: number, deg1: number): string {
  const ro = r + w / 2
  const ri = r - w / 2
  const [ax, ay] = polar(cx, cy, ro, deg0)
  const [bx, by] = polar(cx, cy, ro, deg1)
  const [c2x, c2y] = polar(cx, cy, ri, deg1)
  const [dx, dy] = polar(cx, cy, ri, deg0)
  const large = Math.abs(deg1 - deg0) > 180 ? 1 : 0
  const cap = w / 2
  return (
    `M${n(ax)} ${n(ay)}A${n(ro)} ${n(ro)} 0 ${String(large)} 1 ${n(bx)} ${n(by)}` +
    `A${n(cap)} ${n(cap)} 0 0 1 ${n(c2x)} ${n(c2y)}` +
    `A${n(ri)} ${n(ri)} 0 ${String(large)} 0 ${n(dx)} ${n(dy)}` +
    `A${n(cap)} ${n(cap)} 0 0 1 ${n(ax)} ${n(ay)}Z`
  )
}

/** A cuneiform wedge: a triangular head at (x, y) pointing along `deg` (180 = down), `size` its head's width. */
export function wedge(x: number, y: number, size: number, deg = 180, tail = 1.6): string {
  const [hx, hy] = polar(x, y, size * 0.5, deg - 90)
  const [gx, gy] = polar(x, y, size * 0.5, deg + 90)
  const [tx, ty] = polar(x, y, size * tail, deg)
  return clockwise([[hx, hy], [gx, gy], [tx, ty]])
}

/** Path data moved and scaled: absolute M L H V C Q A Z only (the suits' marks). */
export function place(d: string, s: number, dx: number, dy: number): string {
  const tokens = d.match(/[MLHVCQAZ]|-?\d*\.?\d+/g) ?? []
  const out: string[] = []
  let cmd = ''
  let i = 0
  const num = () => Number(tokens[i++])
  const X = () => n(num() * s + dx)
  const Y = () => n(num() * s + dy)
  while (i < tokens.length) {
    const t = tokens[i] ?? ''
    if (/[A-Z]/.test(t)) {
      cmd = t
      i++
      out.push(cmd)
      if (cmd === 'Z') continue
    }
    if (cmd === 'H') out.push(X())
    else if (cmd === 'V') out.push(Y())
    else if (cmd === 'A') {
      const rx = n(num() * s)
      const ry = n(num() * s)
      out.push(`${rx} ${ry} ${String(num())} ${String(num())} ${String(num())} ${X()} ${Y()}`)
    } else {
      const pairs = cmd === 'C' ? 3 : cmd === 'Q' ? 2 : 1
      const pts: string[] = []
      for (let k = 0; k < pairs; k++) pts.push(`${X()} ${Y()}`)
      out.push(pts.join(' '))
    }
    out.push(' ')
  }
  return out.join('').replace(/ ([A-Z])/g, '$1').trim()
}

/** A band `w` wide along a line through `pts` (sampled finely), its ends square. */
export function ribbon(pts: readonly Pt[], w: number | ((t: number) => number)): string {
  const width = typeof w === 'number' ? () => w : w
  const left: Pt[] = []
  const right: Pt[] = []
  pts.forEach(([x, y], i) => {
    const [px, py] = pts[Math.max(0, i - 1)] ?? [x, y]
    const [nx, ny] = pts[Math.min(pts.length - 1, i + 1)] ?? [x, y]
    const len = Math.hypot(nx - px, ny - py) || 1
    const half = width(i / Math.max(1, pts.length - 1)) / 2
    const ox = (-(ny - py) / len) * half
    const oy = ((nx - px) / len) * half
    left.push([x + ox, y + oy])
    right.push([x - ox, y - oy])
  })
  return clockwise([...left, ...right.reverse()])
}

/** `count + 1` points of a curve x(t), y(t) for t from 0 to 1. */
export function trace(count: number, f: (t: number) => Pt): Pt[] {
  return Array.from({ length: count + 1 }, (_, i) => f(i / count))
}

/** An ellipse turned by `deg`, clockwise. */
export function oval(cx: number, cy: number, rx: number, ry: number, deg = 0): string {
  const a = (deg * Math.PI) / 180
  const ax = cx - rx * Math.cos(a)
  const ay = cy - rx * Math.sin(a)
  const bx = cx + rx * Math.cos(a)
  const by = cy + rx * Math.sin(a)
  return `M${n(ax)} ${n(ay)}A${n(rx)} ${n(ry)} ${n(deg)} 1 1 ${n(bx)} ${n(by)}A${n(rx)} ${n(ry)} ${n(deg)} 1 1 ${n(ax)} ${n(ay)}Z`
}

/** Points turned by `deg` about (cx, cy), then moved by (dx, dy). */
export function turn(pts: readonly Pt[], deg: number, cx: number, cy: number, dx = 0, dy = 0): Pt[] {
  const a = (deg * Math.PI) / 180
  const c = Math.cos(a)
  const s = Math.sin(a)
  return pts.map(([x, y]) => [cx + dx + (x - cx) * c - (y - cy) * s, cy + dy + (x - cx) * s + (y - cy) * c] as const)
}

/** A smooth curve through `pts` (Catmull-Rom), `per` samples between each two. */
export function smooth(pts: readonly Pt[], per = 6): Pt[] {
  const out: Pt[] = []
  const at = (i: number): Pt => pts[Math.max(0, Math.min(pts.length - 1, i))] ?? [0, 0]
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = at(i - 1)
    const [x1, y1] = at(i)
    const [x2, y2] = at(i + 1)
    const [x3, y3] = at(i + 2)
    for (let k = 0; k < per; k++) {
      const t = k / per
      const t2 = t * t
      const t3 = t2 * t
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3)
      out.push([f(x0, x1, x2, x3), f(y0, y1, y2, y3)])
    }
  }
  out.push(at(pts.length - 1))
  return out
}

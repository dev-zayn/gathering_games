// Path tools for the keepers: mirroring a half into a whole (a frontal figure is
// drawn once, left of x = 50), moving and scaling a shape, and bands along a curve.
// Paths here use absolute M, L, H, V, Q, C and Z (H and V are read as lines).
import { circle, n } from '../geom'

type Pt = readonly [number, number]
interface Seg {
  c: 'L' | 'Q' | 'C'
  pts: Pt[]
}
interface Sub {
  start: Pt
  segs: Seg[]
}

const ARITY = { M: 1, L: 1, Q: 2, C: 3 } as const

function parse(d: string): Sub[] {
  const tokens = d.match(/[MLHVQCZ]|-?\d*\.?\d+/g) ?? []
  const subs: Sub[] = []
  let i = 0
  let cmd = ''
  let current: Sub | undefined
  /** The pen's place: H and V move along one axis from it. */
  let pen: Pt = [0, 0]
  const num = (): number => Number(tokens[i++])
  while (i < tokens.length) {
    const t = tokens[i] ?? ''
    if (/[MLHVQCZ]/.test(t)) {
      cmd = t
      i++
      if (cmd === 'Z') {
        if (current) pen = current.start
        current = undefined
        continue
      }
    }
    if (cmd === 'H' || cmd === 'V') {
      const v = num()
      const to: Pt = cmd === 'H' ? [v, pen[1]] : [pen[0], v]
      current?.segs.push({ c: 'L', pts: [to] })
      pen = to
      continue
    }
    const k = ARITY[cmd as keyof typeof ARITY]
    const pts: Pt[] = Array.from({ length: k }, () => [num(), num()] as const)
    pen = pts[pts.length - 1] ?? pen
    if (cmd === 'M') {
      current = { start: pts[0] ?? [0, 0], segs: [] }
      subs.push(current)
      cmd = 'L'
    } else if (current) {
      current.segs.push({ c: cmd as Seg['c'], pts })
    }
  }
  return subs
}

const pt = ([x, y]: Pt) => `${n(x)} ${n(y)}`

function print(subs: readonly Sub[], close = true): string {
  return subs.map((s) => `M${pt(s.start)}${s.segs.map((g) => g.c + g.pts.map(pt).join(' ')).join('')}${close ? 'Z' : ''}`).join('')
}

function mapPts(subs: Sub[], f: (p: Pt) => Pt): Sub[] {
  return subs.map((s) => ({ start: f(s.start), segs: s.segs.map((g) => ({ c: g.c, pts: g.pts.map(f) })) }))
}

/** A closed subpath run backwards (so a mirrored shape keeps its winding). */
function reverse(s: Sub): Sub {
  const ends: Pt[] = [s.start, ...s.segs.map((g) => g.pts[g.pts.length - 1] ?? s.start)]
  const last = ends[ends.length - 1] ?? s.start
  const segs: Seg[] = [{ c: 'L', pts: [last] }]
  for (let i = s.segs.length - 1; i >= 0; i--) {
    const g = s.segs[i]
    const to = ends[i]
    if (!g || !to) continue
    const ctrl = g.pts.slice(0, -1).reverse()
    segs.push({ c: g.c, pts: [...ctrl, to] })
  }
  return { start: s.start, segs }
}

/** A filled shape mirrored across x = `axis`, still clockwise. */
export function mirror(d: string, axis = 50): string {
  return print(mapPts(parse(d), ([x, y]) => [2 * axis - x, y]).map(reverse))
}

/** A half and its mirror: a whole symmetric shape. */
export const sym = (half: string): string => half + mirror(half)

/** Lines (cuts) and their mirror, left open. */
export function symLines(half: string): string {
  return half + print(mapPts(parse(half), ([x, y]) => [100 - x, y]), false)
}

/** A shape moved by (dx, dy) and scaled by `s` about the origin first. */
export function place(d: string, dx: number, dy: number, s = 1, open = false): string {
  return print(mapPts(parse(d), ([x, y]) => [x * s + dx, y * s + dy]), !open)
}

/** Points along a cubic Bézier. */
export function bez(p0: Pt, p1: Pt, p2: Pt, p3: Pt, steps = 12): Pt[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps
    const u = 1 - t
    const a = u * u * u
    const b = 3 * u * u * t
    const c = 3 * u * t * t
    const e = t * t * t
    return [a * p0[0] + b * p1[0] + c * p2[0] + e * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + e * p3[1]] as const
  })
}

/** A band along a line of points, `w0` wide at its start tapering to `w1`, clockwise. */
export function band(points: readonly Pt[], w0: number, w1 = w0): string {
  const left: Pt[] = []
  const right: Pt[] = []
  points.forEach((p, i) => {
    const a = points[Math.max(0, i - 1)] ?? p
    const b = points[Math.min(points.length - 1, i + 1)] ?? p
    const dx = b[0] - a[0]
    const dy = b[1] - a[1]
    const len = Math.hypot(dx, dy) || 1
    const w = (w0 + (w1 - w0) * (i / Math.max(1, points.length - 1))) / 2
    left.push([p[0] + (dy / len) * w, p[1] - (dx / len) * w])
    right.push([p[0] - (dy / len) * w, p[1] + (dx / len) * w])
  })
  const ring = [...left, ...right.reverse()]
  let area = 0
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length] ?? p
    area += p[0] * q[1] - q[0] * p[1]
  })
  const ordered = area > 0 ? ring : ring.reverse()
  return `${ordered.map((p, i) => `${i === 0 ? 'M' : 'L'}${pt(p)}`).join('')}Z`
}

/** Round beads of radius r at each point (a segmented tail). */
export function beads(points: readonly Pt[], r0: number, r1 = r0): string {
  return points.map((p, i) => circle(p[0], p[1], r0 + ((r1 - r0) * i) / Math.max(1, points.length - 1))).join('')
}

/** A disk with `count` round lumps on its rim: a mane, a head of coiled hair. */
export function lumps(cx: number, cy: number, r: number, count: number, depth: number, turn = 0): string {
  const out: string[] = []
  for (let i = 0; i < count; i++) {
    const a0 = ((i / count) * 360 + turn - 90) * (Math.PI / 180)
    const a1 = (((i + 1) / count) * 360 + turn - 90) * (Math.PI / 180)
    const am = (a0 + a1) / 2
    const p0: Pt = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)]
    const p1: Pt = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)]
    const c: Pt = [cx + (r + depth * 2) * Math.cos(am), cy + (r + depth * 2) * Math.sin(am)]
    out.push(`${i === 0 ? `M${pt(p0)}` : ''}Q${pt(c)} ${pt(p1)}`)
  }
  return `${out.join('')}Z`
}

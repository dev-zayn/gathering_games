/** The axis every piece is turned round, in the 100-unit box. */
export const AXIS = 50

type Point = readonly [r: number, y: number]

/** One step down a turned part's right-hand profile, in (r, y), r measured from
 *  the axis: a line to a point, a quadratic (control, point) or a cubic
 *  (control, control, point). */
export type Seg = Point | readonly [number, number, number, number] | readonly [number, number, number, number, number, number]

/** A turned part's right-hand edge, from its top to its bottom. */
export interface Profile {
  readonly from: Point
  readonly down: readonly Seg[]
}

/** The shapes a piece is built from, drawn in order (later ones in front).
 *  `brass` parts are the Abbasid band; a `shape` brings its own shading. */
export type Part =
  | { readonly kind: 'lathe'; readonly profile: Profile; readonly brass?: boolean }
  | { readonly kind: 'ball'; readonly cx: number; readonly cy: number; readonly r: number; readonly brass?: boolean }
  | {
      readonly kind: 'shape'
      readonly d: string
      readonly shade?: string
      readonly light?: string
      /** Filled in the shade tone instead of the body (the knight's mane). */
      readonly dark?: boolean
    }

const n = (v: number): string => String(Math.round(v * 100) / 100)
const at = (k: number, p: readonly number[], i: number): string =>
  `${n(AXIS + k * (p[i] ?? 0))} ${n(p[i + 1] ?? 0)}`

const endOf = (s: Seg): Point => {
  const r = s[s.length - 2] ?? 0
  const y = s[s.length - 1] ?? 0
  return [r, y]
}

function down(p: Profile, k: number): string {
  return p.down
    .map((s) => {
      if (s.length === 2) return `L${at(k, s, 0)}`
      if (s.length === 4) return `Q${at(k, s, 0)} ${at(k, s, 2)}`
      return `C${at(k, s, 0)} ${at(k, s, 2)} ${at(k, s, 4)}`
    })
    .join('')
}

function up(p: Profile, k: number): string {
  const ends = [p.from, ...p.down.map(endOf)]
  const out: string[] = []
  for (let i = p.down.length - 1; i >= 0; i--) {
    const s = p.down[i]
    const back = ends[i]
    if (!s || !back) continue
    if (s.length === 2) out.push(`L${at(k, back, 0)}`)
    else if (s.length === 4) out.push(`Q${at(k, s, 0)} ${at(k, back, 0)}`)
    else out.push(`C${at(k, s, 2)} ${at(k, s, 0)} ${at(k, back, 0)}`)
  }
  return out.join('')
}

/** The strip of a turned part between `a·r` and `b·r` from the axis (negative is
 *  the left side): (-1, 1) is the whole silhouette, (0.4, 1) the shaded flank. */
export function band(p: Profile, a: number, b: number): string {
  const last = endOf(p.down[p.down.length - 1] ?? p.from)
  return `M${at(b, p.from, 0)}${down(p, b)}L${at(a, last, 0)}${up(p, a)}Z`
}

/** A round part's shaded crescent on its right. */
export function crescent(cx: number, cy: number, r: number, k: number): string {
  return `M${n(cx)} ${n(cy - r)}A${n(r)} ${n(r)} 0 0 1 ${n(cx)} ${n(cy + r)}A${n(r * k)} ${n(r)} 0 0 0 ${n(cx)} ${n(cy - r)}Z`
}

/** The light caught on a round part's upper left. */
export function glint(cx: number, cy: number, r: number): string {
  const x = cx - r * 0.45
  const y = cy - r * 0.36
  const rx = r * 0.2
  const ry = r * 0.34
  return `M${n(x)} ${n(y - ry)}A${n(rx)} ${n(ry)} 0 1 0 ${n(x)} ${n(y + ry)}A${n(rx)} ${n(ry)} 0 1 0 ${n(x)} ${n(y - ry)}Z`
}

/** A path's numbers, rounded, for template strings. */
export const num = n

import { litEdge, mirror, underside, type Pt } from '../kit'
import type { Part, Stuff } from './Solid'

/** A part mirrored about y = axis (every craft seen from above is), from its upper
 *  outline left to right: shaded below the axis, lit `lit` deep along the top. */
export function sym(half: readonly Pt[], o: { axis?: number; lit?: number; stuff?: Stuff; w?: number; flat?: boolean } = {}): Part {
  const axis = o.axis ?? 50
  const lit = o.lit ?? 4
  return {
    d: mirror(half, axis),
    shade: o.flat ? undefined : underside(half, axis),
    light: lit > 0 ? litEdge(half, lit, axis) : undefined,
    stuff: o.stuff,
    w: o.w,
  }
}

/** An upper outline turned to face left: mirrored about x = cx, still left to right. */
export const facingLeft = (half: readonly Pt[], cx: number): Pt[] => half.map(([x, y]): Pt => [2 * cx - x, y]).reverse()

/** A straight bar from x0 to x1, `h` thick, centred on y: a barrel, a band, a nacelle. */
export const bar = (x0: number, x1: number, y: number, h: number): Pt[] => [
  [x0, y - h / 2],
  [x1, y - h / 2],
]

/** An ellipse's upper outline, left to right, in `n` steps: a funnel, a dome, a hatch. */
export function oval(cx: number, cy: number, rx: number, ry: number, n = 12): Pt[] {
  const out: Pt[] = []
  for (let i = 0; i <= n; i++) {
    const a = Math.PI - (i * Math.PI) / n
    out.push([cx + rx * Math.cos(a), cy - ry * Math.sin(a)])
  }
  return out
}

/** A propeller engine on a wing at height y and its twin across the axis: a nacelle
 *  from x0 tapering back into the wing to its cowling at x1, `h` thick, its spinning
 *  propeller a pale blur. */
export function engines(x0: number, x1: number, y: number, h: number): Part[] {
  const out: Part[] = []
  const r = h / 2
  for (const cy of [y, 100 - y]) {
    const nacelle: Pt[] = [[x0, cy - r * 0.3], [x0 + (x1 - x0) * 0.4, cy - r * 0.85], [x1 - 7, cy - r], [x1 - 1.5, cy - r * 0.8], [x1, cy - r * 0.4], [x1, cy]]
    out.push(sym(nacelle, { axis: cy, lit: 1.8, w: 2.4 }))
    out.push(sym([[x1 - 6, cy - r * 0.97], [x1 - 1.5, cy - r * 0.8], [x1, cy - r * 0.4], [x1, cy]], { axis: cy, stuff: 'dark', lit: 0, w: 2 }))
    out.push({ d: mirror(oval(x1 + 3.5, cy, 2.8, h * 1.25, 8), cy), stuff: 'pale', w: 0, opacity: 0.75 })
    out.push({ d: mirror(oval(x1 + 2, cy, 2.8, 2.8, 6), cy), stuff: 'dark', w: 1.4 })
  }
  return out
}

/** A scorch on a wreck: where, and how big. */
export type Spot = readonly [x: number, y: number, r: number]

/** A craft's drawing: its parts, its shadow's offset, and where a wreck is burnt. */
export interface Craft {
  parts: readonly Part[]
  shadow: Pt
  scorch: readonly Spot[]
}

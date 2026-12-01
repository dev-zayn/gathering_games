// Small repeated marks cut into a relief: scales, feathers, curls.
import { n } from '../geom'

/** Rows of scale arcs (little U's) over a band: from x0 to x1, rows at each y in `ys`,
 *  `w` apart, every other row staggered. Clip to the body by keeping them inside it. */
export function scales(x0: number, x1: number, ys: readonly number[], w: number): string {
  const out: string[] = []
  ys.forEach((y, row) => {
    for (let x = x0 + (row % 2 === 0 ? 0 : w / 2); x + w <= x1; x += w) {
      out.push(`M${n(x)} ${n(y)}Q${n(x + w / 2)} ${n(y + w * 0.75)} ${n(x + w)} ${n(y)}`)
    }
  })
  return out.join('')
}

/** A small spiral curl, the Babylonian mark for a tuft of hair. */
export function curl(cx: number, cy: number, r: number): string {
  return `M${n(cx + r)} ${n(cy)}A${n(r)} ${n(r)} 0 1 1 ${n(cx)} ${n(cy - r)}Q${n(cx - r * 0.2)} ${n(cy - r * 0.2)} ${n(cx + r * 0.3)} ${n(cy)}`
}

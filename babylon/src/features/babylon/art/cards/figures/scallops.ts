import { n } from '../../geom'

/** A row of small downward arcs from x0 to x1 at height y, each about `w` wide: a flounce's edge. */
export function scallops(x0: number, x1: number, y: number, w: number): string {
  const count = Math.max(1, Math.round((x1 - x0) / w))
  const step = (x1 - x0) / count
  let d = `M${n(x0)} ${n(y)}`
  for (let i = 0; i < count; i++) {
    const a = x0 + step * i
    d += `Q${n(a + step / 2)} ${n(y + step * 0.75)} ${n(a + step)} ${n(y)}`
  }
  return d
}

import { num } from '../kit'

/** A hazard band's black stripes, w × h from the origin, leaning forward at 45°,
 *  each as wide as the gap after it. The stripes run past both ends: draw them in a
 *  box that crops (an svg of its own). */
export function stripes(w: number, h: number): string {
  const step = h * 2
  const out: string[] = []
  for (let x = -step; x < w + step; x += step) {
    out.push(`M${num(x)} ${num(h)}L${num(x + h)} 0H${num(x + h + step / 2)}L${num(x + step / 2)} ${num(h)}Z`)
  }
  return out.join('')
}

import type { Weapon } from '@shared/fleet/types'
import { arc, circle, poly, rect, star, type Pt } from '../kit'

/** One stroke of a stencil: a shape filled, a line `w` wide, or a hole cut in ink. */
export interface Stroke {
  d: string
  w?: number
  cut?: boolean
}

/** A slim missile centred on (x, y), `k` its scale, its nose at angle `deg` (0 up),
 *  its nose cut from the body by a stencil's bridge. */
function missile(x: number, y: number, deg: number, k = 1.18): string {
  const a = (deg * Math.PI) / 180
  const p = (dx: number, dy: number): Pt => [x + k * (dx * Math.cos(a) - dy * Math.sin(a)), y + k * (dx * Math.sin(a) + dy * Math.cos(a))]
  return poly([p(0, -18), p(4.8, -9), p(-4.8, -9)]) + poly([p(-4.8, -6), p(4.8, -6), p(4.8, 6), p(9, 14), p(-9, 14), p(-4.8, 6)])
}

/** A jet from above, nose to the right, centred on y. */
function jet(y: number): string {
  const top: Pt[] = [[97, y], [90, y - 3.5], [77, y - 4.5], [65, y - 22], [57, y - 22], [61, y - 4.5], [53, y - 4], [48, y - 13], [43, y - 13], [45, y - 2], [43, y]]
  return poly([...top, ...top.map(([x, yy]): Pt => [x, 2 * y - yy]).reverse()])
}

/** A cannon's barrel from (x0, y0) to (x1, y1), tapering from h0 to h1 wide. */
function barrel(x0: number, y0: number, x1: number, y1: number, h0: number, h1: number): string {
  const len = Math.hypot(x1 - x0, y1 - y0)
  const nx = -(y1 - y0) / len
  const ny = (x1 - x0) / len
  return poly([
    [x0 + nx * h0, y0 + ny * h0],
    [x1 + nx * h1, y1 + ny * h1],
    [x1 - nx * h1, y1 - ny * h1],
    [x0 - nx * h0, y0 - ny * h0],
  ])
}

const broken = (r: number, at: readonly number[], half: number): string => at.map((a) => arc(50, 50, r, a - half, a + half)).join('')

const square = (x: number, y: number, s: number): string => rect(x - s / 2, y - s / 2, s, s)

/** Each weapon's stencil, in a 100-unit square. */
export const GLYPHS: Readonly<Record<Weapon, readonly Stroke[]>> = {
  shot: [
    { d: broken(29, [45, 135, 225, 315], 31), w: 10 },
    { d: 'M50 4V24M50 76V96M4 50H24M76 50H96', w: 10 },
    { d: circle(50, 50, 7) },
  ],
  salvo: [{ d: [missile(50, 52, 0, 1.1), missile(24, 24, -45), missile(76, 24, 45), missile(24, 76, -135), missile(76, 76, 135)].join('') }],
  raid: [
    { d: 'M5 50H12M20 50H27M35 50H40', w: 9 },
    { d: jet(50) },
  ],
  blast: [
    { d: `${square(63, 15, 21)}${square(86, 15, 21)}${square(63, 38, 21)}${square(86, 38, 21)}`, w: 5 },
    { d: star(74.5, 26.5, 8, 17, 7, 22.5) },
    { d: 'M22 76L5 93', w: 8 },
    { d: barrel(8, 76, 47, 50, 8, 6) },
    { d: 'M45 46L50.5 54', w: 6.5 },
    { d: circle(28, 73, 13) },
    { d: circle(28, 73, 4), cut: true },
  ],
  scan: [
    { d: broken(35, [0, 90, 180, 270], 30), w: 6.5 },
    { d: broken(45.5, [45, 135, 225, 315], 26), w: 5.5 },
    {
      d: [-15, 0, 15]
        .flatMap((dy) => [-15, 0, 15].map((dx) => square(50 + dx, 50 + dy, 10.5)))
        .join(''),
    },
  ],
}

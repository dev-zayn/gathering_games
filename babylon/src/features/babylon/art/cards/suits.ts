// The four suits' marks in a 24-unit square, centred on (12, 12): one filled path
// each, so they read at 12 px, and a few lines of detail for the big ones (the ace).
import { around, circle, n, polar, star } from '../geom'
import type { Suit } from '@shared/run/types'

/** A wavy ray from radius r0 to r1 at angle `deg`, `w` wide at its root, tapering. */
function wavyRay(deg: number, r0: number, r1: number, w: number): string {
  const steps = 10
  const side = (s: 1 | -1) =>
    Array.from({ length: steps + 1 }, (_, i) => {
      const t = i / steps
      const r = r0 + (r1 - r0) * t
      const wave = 0.85 * Math.sin(t * Math.PI * 2)
      const half = (w / 2) * (1 - t * 0.85)
      // offset sideways, in degrees at this radius
      const off = ((wave + s * half) / r) * (180 / Math.PI)
      return polar(12, 12, r, deg + off)
    })
  const left = side(-1)
  const right = side(1).reverse()
  return [...left, ...right].map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${n(x)} ${n(y)}`).join('') + 'Z'
}

/** A long point from the disk at angle `deg`. */
function point(deg: number, r0: number, r1: number, w: number): string {
  const [ax, ay] = polar(12, 12, r0, deg - (w / r0) * (90 / Math.PI))
  const [bx, by] = polar(12, 12, r1, deg)
  const [cx, cy] = polar(12, 12, r0, deg + (w / r0) * (90 / Math.PI))
  return `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}L${n(cx)} ${n(cy)}Z`
}

// Shamash's sun: a disk, four long points and four wavy rays between them.
const SUN = [
  circle(12, 12, 5.9),
  around(4, (deg) => point(deg, 5, 11.8, 4.6)),
  around(4, (deg) => wavyRay(deg + 45, 4.8, 11.2, 2.9)),
].join('')

// Sin's crescent, horns up: a disk less a disk above it.
const MOON = 'M5.01 4.06A9.5 9.5 0 1 0 18.99 4.06A7.2 7.2 0 1 1 5.01 4.06Z'

// Ishtar's star: eight thin points.
const STAR = star(12, 12, 8, 11.8, 4.3, 0)

// Marduk's marru, the digging spade: a T grip, a short shaft, the triangular blade down.
const SPADE =
  'M8 1.2H16Q17.3 1.2 17.3 2.5Q17.3 3.8 16 3.8H13.5V8.6L14.6 9.8H19.4Q21 9.8 20.6 11.4Q18.6 18 12 22.9Q5.4 18 3.4 11.4Q3 9.8 4.6 9.8H9.4L10.5 8.6V3.8H8Q6.7 3.8 6.7 2.5Q6.7 1.2 8 1.2Z'

export const SUIT_PATH: Record<Suit, string> = { sun: SUN, moon: MOON, star: STAR, spade: SPADE }

/** Ivory lines laid over a big mark (the ace): the sun's ring, the moon's inner edge, the star's heart, the blade's spine. */
export const SUIT_DETAIL: Record<Suit, string> = {
  sun: `${circle(12, 12, 4.1)}${star(12, 12, 4, 3.4, 1.1, 0)}`,
  moon: 'M5.6 9.4Q12 20.8 18.4 9.4',
  star: circle(12, 12, 2.1),
  spade: 'M12 12.6V19.4',
}

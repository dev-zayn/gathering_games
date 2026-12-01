import { circle, n } from '../geom'
import { band, mirror, sym, symLines } from './shapes'
import type { Layer } from './layer'

// Pazuzu, king of the wind demons: a snarling head with bulging eyes and small horns,
// wings raised behind it, the wind curling at its feet. Frontal, symmetric about x = 50.

/** A wind curl: a tapering band turning inward `turns` times from radius r. */
function gust(cx: number, cy: number, r: number, turns: number, flip: 1 | -1): string {
  const steps = Math.round(turns * 18)
  const pts = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps
    const a = Math.PI / 2 + flip * t * turns * Math.PI * 2
    const rr = r * (1 - t * 0.7)
    return [cx + flip * rr * Math.cos(a) * -1, cy - rr * Math.sin(a)] as const
  })
  return band(pts, 3.4, 1.4)
}

const WING = sym(
  'M40 46C34 34 22 20 7.6 8.6Q5.4 7.6 6.2 10.6L9.6 22.4Q11.6 25.6 15 24.4L16 32.4Q18 35.6 21.4 34.4L23 40.4Q26 43.6 29.4 42.4L33 50Z',
)
const GUSTS = gust(18, 76, 9, 1.1, 1) + mirror(gust(18, 76, 9, 1.1, 1)) + gust(50, 87, 5.4, 0.9, 1)
const NECK = sym('M50 66L42 66L40.6 80Q45 82 50 81.6Z')
const EARS = sym('M33.6 44.6Q25.6 39 23.4 45.4Q26.4 51 32.6 50.6Z')
const HORN_HALF = band([[41.6, 35], [37.6, 28.6], [37.4, 22.6], [40.6, 18.6]], 4.4, 1.2)
const HORNS = HORN_HALF + mirror(HORN_HALF)
const FACE = sym('M50 29.6C40.4 29.6 32.4 35.6 31.4 45.6C30.6 53.6 32.4 61.6 36.4 67.6C40.4 73.6 45 75.6 50 75.6Z')
const BROW = sym('M50 41.6Q42 36.6 34 41.6Q35 46.4 38.4 46Q44 43 50 45.6Z')
const MOUTH = sym('M50 59.6L38 58.6Q35 60.6 37 65.6Q41 70.6 50 70.6Z')
const TEETH = sym('M37.6 59.6L41.8 59.8L41 64.2L38.4 63.4ZM43.4 60L47 60.2L46.4 64.6L43 64.4ZM48.4 60.2H50V65L48 64.8Z')
const EYES = circle(41.4, 50.2, 4.8) + circle(58.6, 50.2, 4.8)

export const PAZUZU: Layer[] = [
  {
    parts: [WING, GUSTS, NECK, EARS, HORNS, FACE, BROW],
    cuts: symLines('M50 33.6V38.6M45.4 34.4L46.4 38.8M42.4 73.4Q46 76.6 50 76.6M28 38L16.6 30M31 46L21 39M24 22L13 13'),
    holes: EYES + MOUTH + `M${n(47.4)} 55Q50 53.4 52.6 55Q50 57.4 47.4 55Z`,
  },
  { parts: [circle(41.4, 50.2, 4), circle(58.6, 50.2, 4), TEETH], rim: 0.6, edge: 0.7, holes: circle(41.8, 50.8, 1.5) + circle(58.2, 50.8, 1.5) },
]

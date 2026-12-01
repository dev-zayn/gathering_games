import { circle, ellipse } from '../geom'
import { band, mirror, sym, symLines } from './shapes'
import type { Layer } from './layer'

// Ereshkigal, queen of the underworld, as the Burney relief shows a winged goddess:
// a horned crown, wings hanging down, the rod-and-ring in each raised hand, a robe of
// feathers to the ankle, an owl's talons. Frontal, symmetric about x = 50.

const WING = sym(
  'M42 32C30 28 18 31 11.5 39L9.6 80Q10.8 85 14 81.6L16.6 84.6Q20.6 86 21 80.4L24.4 82.6Q28.2 82.4 28 76.6C31 64 36 51 42 44Z',
)
const ROBE = sym('M50 34L42.4 35Q39 40 40.2 46L37.6 76.6Q44 78.4 50 78Z')
const ARM_HALF = band([[42, 37.4], [36.4, 45], [33.8, 38.6], [32.6, 31.4]], 4.6, 3.8)
const ARMS = ARM_HALF + mirror(ARM_HALF)
const RINGS = circle(31.4, 25.4, 4.6) + circle(68.6, 25.4, 4.6)
const HAIR = sym('M50 13.6C42.4 13.6 38.6 19.6 38.6 27.6L39.4 37.6Q44 39.6 50 38.6Z')
const FACE = ellipse(50, 25.4, 6.2, 7.6)
const CROWN = sym('M50 4.4Q46 4.4 44.2 5.6L44 18.6H50Z')
const HORNS = sym('M44.4 9.8Q41 9.8 40.2 6.4Q40 11.8 44.3 12.8ZM44.2 15.2Q40.8 15.2 40 11.8Q39.8 17.2 44.1 18.2Z')
const FEET = sym('M47.6 76.4L44 76.4L44 79.4L38.4 81.4Q37 83.2 39.2 83.4L43.4 82.6L44.6 84.6Q46 85.4 46.6 83.6L47.6 82Z')

export const ERESHKIGAL: Layer[] = [
  {
    parts: [WING, FEET, ROBE, ARMS, RINGS, HAIR, FACE, HORNS, CROWN],
    cuts: symLines(
      'M36 38C26 40 20 50 17 68M30 35.6C22 40 15.6 52 13.4 72M41.6 50Q45.8 53.2 50 50M41 57.4Q45.6 60.6 50 57.4M40.4 64.8Q45.2 68 50 64.8M39.8 72.2Q45 75.4 50 72.2M44.6 9.2Q47 10.4 50 10.4M44.4 14.6Q47 15.8 50 15.8',
    ),
    holes: circle(31.4, 25.4, 2) + circle(68.6, 25.4, 2) + ellipse(47.4, 25, 1.4, 0.9) + ellipse(52.6, 25, 1.4, 0.9),
  },
]

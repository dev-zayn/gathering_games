import { circle, ellipse } from '../geom'
import { band, mirror, lumps, sym, symLines } from './shapes'
import type { Layer } from './layer'

// Lamashtu, the lion-headed demoness: a donkey's long ears, a snake gripped in each
// hand, a shaggy robe, a bird's talons. Frontal, symmetric about x = 50.

const SNAKE_PTS = Array.from({ length: 15 }, (_, i) => [15 + 3.6 * Math.sin(i * 0.9), 24 + i * 4.2] as const)
const SNAKE_HALF = band(SNAKE_PTS, 4.4, 1.6)
const SNAKES = SNAKE_HALF + mirror(SNAKE_HALF) + ellipse(15, 20.6, 3.4, 4.4) + ellipse(85, 20.6, 3.4, 4.4)
const ARM_HALF = band([[41, 40.6], [30, 43.6], [19.6, 45.6]], 5, 4)
const ARMS = ARM_HALF + mirror(ARM_HALF)
const HANDS = circle(18, 45.8, 3.4) + circle(82, 45.8, 3.4)
const ROBE = sym('M50 37.6L40.6 38Q36.4 44 36.4 52L31.6 77L35.2 73.6L37 78.6L40.2 74.4L43 79.4L46.2 75.2L50 79.6Z')
const FEET = sym('M47.6 76L44.4 76L44 79.6L38.6 81.6Q37.2 83.4 39.4 83.6L43.4 82.8L44.6 84.8Q46 85.6 46.6 83.8L47.6 82Z')
const EARS = sym('M41.6 18.6Q33.4 8.6 35.4 2.6Q41.6 6.4 45 15Z')
const MOUTH = sym('M50 32.6L45.2 33.2Q46.4 39.4 50 39.6Z')

export const LAMASHTU: Layer[] = [
  {
    parts: [SNAKES, FEET, ROBE, ARMS, HANDS],
    cuts: symLines('M44 46L41 52M47 50L44.6 57M40.4 60L38.4 67M45.4 62L43.6 69'),
  },
  {
    parts: [EARS, lumps(50, 27, 13.6, 13, 2, 14)],
    deep: true,
    cuts: symLines('M38.6 8.4Q40.4 12 42.2 14.6M38.4 17.8Q36 22 37.2 27M37.6 31.4Q38 36 41 39.4'),
  },
  {
    parts: [ellipse(50, 28.6, 8.8, 9.6)],
    holes:
      MOUTH +
      ellipse(46.2, 26.4, 1.9, 1.3) +
      ellipse(53.8, 26.4, 1.9, 1.3) +
      circle(50, 31.2, 1.3) +
      circle(13.8, 19.6, 1) +
      circle(86.2, 19.6, 1),
  },
]

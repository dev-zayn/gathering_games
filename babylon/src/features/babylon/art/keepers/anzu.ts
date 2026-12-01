import { ellipse } from '../geom'
import { lumps, sym, symLines } from './shapes'
import type { Layer } from './layer'

// Anzu, the lion-headed storm eagle who stole the tablet of destinies: frontal,
// wings spread wide, the tail fanned, talons out. Symmetric about x = 50.

const WING = sym(
  'M44 37C34 28 20 22 6.5 19.5Q4 19.4 4.6 22.4L7 44Q8 52 11 53Q13 52 15 47Q16 56 20 57Q22 56 24 50Q25 59 29 60Q31 59 33 53Q34 61 38 62Q41 61 44 56Z',
)
const TAIL = sym('M50 60L44 61L35 78Q37 81 40 79Q42 82 45 80Q47 83 50 81Z')
const LEGS = sym('M45 58L47 64L40 71L36 73L30.6 74.6L34.4 76.2L31.6 80.4L36.6 78L38 82.6L40.4 77L42 73.6Z')
const BODY = sym('M50 38L43 41C40 48 40 56 43 62L50 64Z')
const EARS = sym('M41.5 21L38.6 13.6L45 17.6Z')
const FACE = sym('M50 18.6C44.4 18.6 41 22.4 41 27.6C41 32.4 43 36 46.4 38.4L50 39.2Z')
const MUZZLE = sym('M50 29.6L46.6 30.4Q43.6 33 45 36.2Q47.2 38.6 50 38.4Z')
const NOSE = sym('M50 29.8L47.4 30.2Q48.2 32.6 50 33Z')
const MOUTH = sym('M50 35.2L47.2 35.6Q48 38.4 50 38.6Z')

export const ANZU: Layer[] = [
  {
    parts: [WING, TAIL, LEGS, BODY],
    cuts: symLines(
      'M40 43C31 35 19 30 8 28.5M39 50C31 43 20 38 8.5 37.5M13 46L12 39M19 49L18 40M25 52L24 42M31 55L30 44M37 57L36 47' +
        'M46 45Q48 47.4 50 45M45 51Q47.6 53.4 50 51M44 57Q47 59.4 50 57M42 70L46 66M40 75L44 70',
    ),
  },
  { parts: [EARS, lumps(50, 27.4, 13.4, 14, 2.1, 13)], deep: true, cuts: symLines('M38.6 20Q36 24 37 29M37.4 32Q38 37 41 40') },
  {
    parts: [FACE, MUZZLE],
    cuts: symLines('M43.4 25.4Q46 23.4 48.4 24.8'),
    holes: NOSE + MOUTH + ellipse(46.2, 27.4, 1.8, 1.2) + ellipse(53.8, 27.4, 1.8, 1.2),
  },
]

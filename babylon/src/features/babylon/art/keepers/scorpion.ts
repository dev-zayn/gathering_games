import { bez, band, beads } from './shapes'
import { circle } from '../geom'
import type { Layer } from './layer'

// The scorpion-man, guardian of the mountain where the sun rises: an archer's
// bearded torso in a horned cap on a scorpion's body, the tail curled over. Facing left.

const legs = (dx: number) =>
  [48, 60, 72].map((x) => band([[x + dx, 66], [x + dx - 6, 73], [x + dx - 9, 82]], 4.2, 2.6)).join('')

const TAIL_PTS = [
  [82, 59],
  [87.5, 51.5],
  [90.5, 43],
  [90.5, 34.5],
  [87.5, 26.5],
  [81.5, 20.5],
  [74.5, 17.5],
  [67.5, 18.5],
] as const

const STING = circle(62.5, 22, 3.8) + band(bez([62, 24], [60, 27], [58, 29], [55, 30]), 3, 0.6)
const ABDOMEN = 'M36 60C50 54 70 54 82 58C89 61 89 67 83 70C68 73 52 73 40 71C34 69 33 63 36 60Z'
const TORSO = 'M44 38C50 44 51 54 48 62L37 63C35 56 32 49 31 43Q33 38 44 38Z'
const FACE = 'M43.4 30.6Q43.4 23 38.4 21.6Q33.4 21 31.4 25L26.6 30Q26 31.6 27.8 32L29 33.6L32.4 35.4L43.4 35Z'
const BEARD = 'M29.8 33.4L43.6 33Q44.4 40.4 41.8 45.4L31.4 47.8Q28.4 47.6 28.6 44.6Z'
const CAP = 'M33.6 24.4L34.4 11.6Q39 8.4 43.6 11.6L44.4 25Z'
const HORN = band(bez([36.4, 22.4], [31.4, 22.4], [28.8, 20.6], [28.8, 17]), 3, 0.8)
const BOW = band(bez([22, 31], [11, 41], [11, 61], [22, 71]), 3.4, 3.4)
const FRONT_ARM = band([[38, 48], [27, 50], [17.4, 51]], 5, 4)

export const SCORPION: Layer[] = [
  { parts: [legs(5), beads(TAIL_PTS, 5.4, 3.8), STING, ABDOMEN, legs(0)] },
  {
    parts: [TORSO, CAP, HORN, FACE, BEARD, BOW, FRONT_ARM],
    cuts:
      'M48 57Q46.5 64 48 71.5M58 56Q56.5 64 58 72M68 56Q66.5 64 68 72M77 57.4Q75.5 64 77 71' +
      'M22.6 32L34.6 52L22.6 70M31 37.4Q36.6 39 42.6 37M30.4 41.4Q36 43 41.8 41M34.6 15.4Q39 17.4 43.6 15.4M34.4 19.6Q39 21.6 44 19.6M31.4 26.2Q33.4 25.4 35.4 26.2M37.4 55Q42 58 47 56',
    holes: 'M31 28.4Q33 27 35 28.4Q33 29.8 31 28.4Z',
  },
]

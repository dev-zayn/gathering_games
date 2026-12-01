import { circle } from '../geom'
import { LION_EYE, LION_HEAD } from './lion'
import { lumps, mirror, place, sym, symLines } from './shapes'
import type { Layer } from './layer'

// Nergal's mace: a shaft with bands, its head two roaring lions back to back.
// Symmetric about x = 50.

const S = 0.74
const DX = 7.6
const DY = 3.6
const HEAD_L = place(LION_HEAD, DX, DY, S)
const HEADS = HEAD_L + mirror(HEAD_L)
const MANE_L = lumps(35, 28, 12.4, 12, 2.1, 10)
const MANES = MANE_L + mirror(MANE_L)
const EYES_L = place(LION_EYE, DX, DY, S)
const SHAFT = sym('M50 40L46.4 40L46 86L50 86Z')
const BANDS = sym('M50 47L44.2 47.4Q43 50 44.2 52.6L50 53ZM50 64.4L44.4 64.8Q43.2 67.4 44.4 70L50 70.4ZM50 80.4L44.6 80.8Q43.4 83.4 44.6 86L50 86.4Z')

export const NERGAL: Layer[] = [
  {
    parts: [SHAFT, BANDS, circle(50, 90, 4.2), circle(50, 30, 10.4)],
    cuts: symLines('M47.6 24Q46.4 30 47.6 36'),
  },
  { parts: [MANES], deep: true, cuts: symLines('M37.4 19Q41 23 41 29M39 34Q41.6 38 40 43') },
  {
    parts: [HEADS, circle(50, 16.4, 3.6)],
    cuts: symLines(place('M24 38.5Q28.5 35 27.5 29M16 27.2Q19.5 26 23 27.2', DX, DY, S, true)),
    holes: EYES_L + mirror(EYES_L),
  },
]

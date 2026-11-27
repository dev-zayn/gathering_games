// Where a face's parts sit in its 100×100 box: the head centred near (50, 44),
// the shoulders running off the bottom. Path helpers so several round things can
// share one element.

import { str } from '../ink'
import type { FaceShape } from './looks'

/** The head's outline per face shape, centre x 50. */
export const HEAD: Record<FaceShape, string> = {
  oval: 'M50 20C63.5 20 72 30 72 44.5C72 58.5 62.5 68 50 68C37.5 68 28 58.5 28 44.5C28 30 36.5 20 50 20Z',
  round:
    'M50 21C64.5 21 73.5 31 73.5 45C73.5 59 63.5 68 50 68C36.5 68 26.5 59 26.5 45C26.5 31 35.5 21 50 21Z',
  square:
    'M50 20C65 20 73 28 73 42C73 50 72.5 57 69 62C65.5 67 58 69 50 69C42 69 34.5 67 31 62C27.5 57 27 50 27 42C27 28 35 20 50 20Z',
  long: 'M50 18C62.5 18 70.5 28 70.5 43C70.5 58 62 69.5 50 69.5C38 69.5 29.5 58 29.5 43C29.5 28 37.5 18 50 18Z',
}

/** The lit face sits inside the shaded one, nudged up and left, so the shade is a
 *  crescent down the right cheek and under the chin. */
export const LIT = 'translate(5.4 4.3) scale(0.86)'

export const EYE_L = 40.5
export const EYE_R = 59.5
export const EYE_Y = 45

const n = (v: number) => Math.round(v * 100) / 100

/** A circle as path data. */
export const ring = (cx: number, cy: number, r: number) =>
  str`M${n(cx - r)} ${n(cy)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`

/** An ellipse as path data. */
export const oval = (cx: number, cy: number, rx: number, ry: number) =>
  str`M${n(cx - rx)} ${n(cy)}a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0Z`

/** A dot: a zero-length stroke that its round cap turns into a disc. */
export const dot = (x: number, y: number) => str`M${n(x)} ${n(y)}h0.01`

/** The same path data on both eyes: `side(x)` gives the left eye's, mirrored for the right. */
export const both = (part: (cx: number, flip: 1 | -1) => string) =>
  part(EYE_L, 1) + part(EYE_R, -1)

export { n as round2 }

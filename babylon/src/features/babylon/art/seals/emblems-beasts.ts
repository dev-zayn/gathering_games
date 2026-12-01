// The beasts' and the buildings' emblems: the caravan's camel, the lamassu, Tiamat,
// the ziggurat, the hanging gardens, the date palm.
import { circle, n, polar, rrect } from '../geom'
import type { Figure } from '../tones'
import { bar, clockwise, oval, ribbon, smooth, trace } from './shapes'

export const caravan: Figure = {
  parts: [
    bar(37, 56, 35, 82, 4) + bar(43, 56, 44, 82, 4) + bar(63, 56, 61, 82, 4) + bar(69, 55, 71, 82, 4),
    'M34 46Q35 39 44 38Q50 24 60 30Q66 34 69 42Q75 46 74 56Q72 62 64 62H40Q34 61 33 56Z' +
      ribbon(
        trace(12, (t) => [(1 - t) ** 2 * 38 + 2 * (1 - t) * t * 26 + t * t * 26, (1 - t) ** 2 * 50 + 2 * (1 - t) * t * 56 + t * t * 33] as const),
        (t) => 9.5 - 4.5 * t,
      ) +
      'M30 31Q28 25.5 22 26.5L17 29.5Q14 33 16.5 36L21 37L27 36Q31 35 30 31Z' +
      'M27 27L28.5 23L30.5 27.5Z' +
      bar(72, 47, 76, 60, 2.6),
  ],
  cuts: 'M45 40Q52 46 62 40M40 49H66',
  holes: oval(23.5, 30.2, 1.5, 1.1) + 'M17 33.6H21V34.8H17Z',
}

export const lamassu: Figure = {
  parts: [
    bar(32, 60, 32, 81, 5.5) + bar(40, 60, 41, 81, 5.5) + bar(62, 60, 63, 81, 5.5) + bar(70, 58, 71, 81, 5.5) +
      'M30 50Q30 46 36 46H68Q75 47 75 55Q75 63 68 64H36Q30 63 30 57Z' +
      bar(75, 52, 79, 70, 2.6) + circle(79, 72, 3),
    'M37 50Q38 32 54 24Q66 18 79 19L77 25L80 28L74 32L77 36L70 39L72 44L64 46L64 50Z',
    'M24 38L23 28L36 26L36 40Z',
    'M24 38L36 38L37 46Q39 50 37 58L27 58Q24 52 24 46L20 44Z',
  ],
  cuts: 'M42 46Q48 33 60 27M46 47Q52 37 66 32M52 48Q57 41 70 39M24 31.5H36',
  holes:
    oval(27.5, 41.5, 2, 1.3) +
    [48, 52, 56].map((y) => bar(27, y, 35, y, 1.4)).join(''),
}

/** Tiamat's body: from the neck behind her head, an S of coils down to the tail. */
const COIL = smooth(
  [
    [38, 31], [52, 28], [64, 36], [62, 49], [48, 55], [36, 61], [35, 71], [47, 78], [63, 77], [73, 69], [75, 60],
  ],
  7,
)
const FINS = [0.1, 0.18, 0.26]
  .map((t) => {
    const i = Math.round(t * (COIL.length - 1))
    const [x, y] = COIL[i] ?? [0, 0]
    return clockwise([[x - 3.5, y - 3], [x + 1, y - 11], [x + 3.5, y - 3]])
  })
  .join('')

/** Tiamat, the sea dragon: a horned serpent's head, her body in coils behind it. */
export const tiamat: Figure = {
  parts: [
    FINS + ribbon(COIL, (t) => 10 - 7.5 * t),
    circle(35, 31, 6.5) + 'M38 25.5Q31 21.5 25 23.5L19 27.5L26 29.5L37 31Z' + 'M36 34L22.5 34.5L24 38Q31 40.5 38 37Z',
    'M32 25.5Q32 17 38 13Q37 19 38 25Z' + 'M37 26Q42 18 49 17Q44 21 41 28Z',
  ],
  cuts: 'M56 31Q60 35 59 40M44 52Q40 55 38 59M41 72Q44 75 49 75M64 73Q68 71 70 67',
  holes: oval(32.5, 28, 1.9, 1.4) + 'M20.6 30.6L26 29.8L26.8 31.2L21.4 32Z',
}

export const ziggurat: Figure = {
  parts: [
    rrect(21, 69, 58, 12, 1.5),
    rrect(28, 57, 44, 12, 1.5),
    rrect(35, 45, 30, 12, 1.5),
    rrect(41, 35, 18, 10, 1.5),
    'M44 35V28L50 23L56 28V35Z',
    clockwise([[46, 81], [46.5, 45], [53.5, 45], [54, 81]]),
  ],
  cuts: 'M47 75H53M47 69H53M47 63H53M47 57H53M47 51H53',
  holes: [26, 33, 62, 69].map((x) => `M${n(x)} 72H${n(x + 3)}V78H${n(x)}Z`).join('') +
    [32, 39, 58, 64].map((x) => `M${n(x)} 60H${n(x + 3)}V66H${n(x)}Z`).join('') +
    'M48.4 28.5H51.6V35H48.4Z',
}

const arches = (x0: number, y: number, count: number, w: number) =>
  Array.from({ length: count }, (_, i) => {
    const x = x0 + i * (w + 3)
    return `M${n(x)} ${n(y + 9)}V${n(y + w / 2)}A${n(w / 2)} ${n(w / 2)} 0 0 1 ${n(x + w)} ${n(y + w / 2)}V${n(y + 9)}Z`
  }).join('')
const tree = (x: number, y: number, r: number) => circle(x, y - r, r) + circle(x - r * 0.75, y - r * 0.35, r * 0.7) + circle(x + r * 0.75, y - r * 0.35, r * 0.7) + bar(x, y - r, x, y + 2, 2.4)

export const gardens: Figure = {
  parts: [
    tree(43, 41, 5.5) + tree(57, 41, 5.5) + tree(30.5, 54, 4.6) + tree(69.5, 54, 4.6) + tree(24.5, 68, 4) + tree(75.5, 68, 4),
    rrect(21, 68, 58, 13, 1.5),
    rrect(27, 54, 46, 14, 1.5),
    rrect(34, 41, 32, 13, 1.5),
  ],
  cuts: 'M36 54Q36 59 34 61M64 54Q64 59 66 61M28 68Q28 73 26 76M72 68Q72 73 74 76',
  holes: arches(27, 70, 6, 5.2) + arches(33.5, 56, 4, 6) + arches(40.5, 43, 3, 4.6),
}

/** A palm frond from the crown at angle `deg`, `len` long, drooping at its end. */
function frond(deg: number, len: number, droop: number): string {
  const [ex, ey] = polar(50, 36, len, deg)
  return ribbon(
    trace(12, (t) => [50 + (ex - 50) * t, 36 + (ey - 36) * t + droop * t * t] as const),
    (t) => 2 + 7 * Math.sin(Math.PI * Math.min(1, t * 1.1)),
  )
}

export const palm: Figure = {
  parts: [
    ribbon(trace(14, (t) => [50 + 4 * Math.sin(t * Math.PI * 0.9), 82 - 46 * t] as const), (t) => 8 - 2.5 * t) +
      clockwise([[40, 82], [46, 78], [54, 78], [60, 82]]),
    circle(43.5, 45, 3) + circle(41, 49, 3) + circle(45.5, 50, 3) + circle(56.5, 45, 3) + circle(59, 49, 3) + circle(54.5, 50, 3),
    frond(-62, 27, 8) + frond(62, 27, 8) + frond(-95, 27, 13) + frond(95, 27, 13) + frond(-30, 22, 5) + frond(30, 22, 5) + frond(0, 15, 0),
  ],
  cuts: [76, 70, 64, 58, 52, 46].map((y) => `M${n(47)} ${n(y)}L${n(51.5)} ${n(y + 2.5)}L${n(56)} ${n(y)}`).join(''),
}

// The things' emblems: the scribe's tablet, the barley, the rivers, the pebbles, the
// scales, the bricks, the dawn, the knucklebones, the treasury, the bag, the epic, the stele.
import { around, circle, n, petal, polar, rrect } from '../geom'
import type { Figure } from '../tones'
import { bar, clockwise, hole, oval, ribbon, ring, trace, turn, wedge } from './shapes'

type Pt = readonly [number, number]

const WEDGES: readonly (readonly [number, number, number])[] = [
  [31, 33, 90], [38, 33, 90], [46, 31, 180],
  [31, 45, 180], [38, 45, 180], [45, 46, 90],
  [31, 57, 90], [39, 56, 180],
  [31, 69, 180], [38, 69, 90],
]

export const scribe: Figure = {
  parts: [
    rrect(24, 23, 38, 58, 7),
    bar(76, 21, 54, 70, 6.5) + clockwise([[50.6, 68.6], [57.4, 71.4], [50.5, 81]]),
  ],
  cuts: 'M27 39H58M27 51H56M27 63H53',
  holes: WEDGES.map(([x, y, deg]) => wedge(x, y, 5, deg, 1.3)).join(''),
}

/** A barley ear at angle `deg` from the tie, with its kernels. */
const EARS = [-34, -17, 0, 17, 34]
const STALKS: readonly Pt[] = [
  [38, 82], [44, 83], [50, 83.5], [56, 83], [62, 82],
]
export const farmer: Figure = {
  parts: [
    EARS.map((deg) => petal(50, 62, deg, 13, 41, 9.5) + bar(...polar(50, 62, 3, deg), ...polar(50, 62, 15, deg), 3)).join('') +
      STALKS.map(([x, y]) => bar(50, 60, x, y, 3.6)).join(''),
    rrect(42, 59, 16, 6, 2.5),
  ],
  cuts: EARS.map((deg) => {
    const [ax, ay] = polar(50, 62, 18, deg)
    const [bx, by] = polar(50, 62, 37, deg)
    return `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`
  }).join(''),
}

const river = (side: 1 | -1) =>
  ribbon(
    trace(28, (t) => [50 + side * (17 - 14 * t * t) + side * 4.5 * Math.sin(t * Math.PI * 3), 21 + 60 * t] as const),
    8.5,
  )
export const rivers: Figure = {
  parts: [river(-1) + river(1)],
  lights: [-1, 1]
    .map((side) =>
      trace(14, (t) => [50 + side * (17 - 14 * t * t) + side * 4.5 * Math.sin(t * Math.PI * 3), 23 + 52 * t] as const)
        .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${n(x - 1)} ${n(y)}`)
        .join(''),
    )
    .join(''),
}

export const pebbles: Figure = {
  parts: [
    oval(51, 37, 10, 7.5, 8),
    oval(39, 54, 11, 8, -14),
    oval(62, 55, 10.5, 8, 18),
    oval(30, 72, 9.5, 7.5, 6),
    oval(50, 72, 11, 8.5, -6),
    oval(70, 71, 8.5, 7, 22),
  ],
}

const pan = (cx: number) => `M${n(cx - 10)} 59H${n(cx + 10)}Q${n(cx + 9)} 68 ${n(cx)} 68Q${n(cx - 9)} 68 ${n(cx - 10)} 59Z`
export const merchant: Figure = {
  parts: [
    bar(30, 33, 21, 59, 2.4) + bar(30, 33, 39, 59, 2.4) + bar(70, 33, 61, 59, 2.4) + bar(70, 33, 79, 59, 2.4),
    pan(30) + pan(70),
    rrect(47.5, 26, 5, 50, 2) + clockwise([[38, 81], [41, 74], [59, 74], [62, 81]]),
    rrect(25, 30, 50, 5.5, 2.5) + circle(50, 25, 4.5),
  ],
}

const BRICKS: readonly Pt[] = [
  [24, 63], [42, 63], [60, 63],
  [33, 46], [51, 46],
  [42, 29],
]
export const bricks: Figure = {
  parts: BRICKS.map(([x, y]) => rrect(x, y, 16, 14, 1.5)),
  holes: BRICKS.map(([x, y]) => rrect(x + 4.5, y + 4, 7, 6, 1) + rrect(x + 6.3, y + 5.6, 3.4, 2.8, 0.6).replace(/^M/, 'M')).join(''),
}

export const dawn: Figure = {
  parts: [
    `M33 61A17 17 0 0 1 67 61Z` + [-72, -48, -24, 0, 24, 48, 72].map((deg) => wedge(...polar(50, 61, 20.5, deg), 6.5, deg, 1.45)).join(''),
    rrect(21, 61, 58, 6.5, 3),
    ribbon(trace(16, (t) => [28 + 44 * t, 73.5 + 1.8 * Math.sin(t * Math.PI * 4)] as const), 4.2),
    ribbon(trace(12, (t) => [36 + 28 * t, 81 + 1.6 * Math.sin(t * Math.PI * 3)] as const), 3.8),
  ],
}

/** A knucklebone: a long lump pinched at the middle, turned by `deg`. */
function knucklebone(cx: number, cy: number, deg: number): string {
  const k = 1.22
  const p = (x: number, y: number): Pt => turn([[cx + x * k, cy + y * k]], deg, cx, cy)[0] ?? [cx, cy]
  const s = (x: number, y: number) => {
    const [a, b] = p(x, y)
    return `${n(a)} ${n(b)}`
  }
  return (
    `M${s(-16, -3)}C${s(-16, -10)} ${s(-9, -11.5)} ${s(-5, -8)}Q${s(0, -4.5)} ${s(5, -8)}` +
    `C${s(9, -11.5)} ${s(16, -10)} ${s(16, -3)}L${s(16, 3)}C${s(16, 10)} ${s(9, 11.5)} ${s(5, 8)}` +
    `Q${s(0, 4.5)} ${s(-5, 8)}C${s(-9, 11.5)} ${s(-16, 10)} ${s(-16, 3)}Z`
  )
}
export const knuckles: Figure = {
  parts: [knucklebone(41, 37, -30), knucklebone(58, 65, 14)],
  cuts: oval(41, 37, 6, 3.4, -30) + oval(58, 65, 6, 3.4, 14),
  holes: oval(41, 37, 3, 1.6, -30) + oval(58, 65, 3, 1.6, 14),
}

export const treasury: Figure = {
  parts: [
    'M40 30H56L55 35Q69 41 69 56Q69 72 57 80H39Q27 72 27 56Q27 41 41 35Z',
    rrect(36, 25, 24, 6.5, 3),
    ring(68, 67, 9.5, 4.8),
    ring(58, 76, 8, 4),
    ring(48, 20.5, 7, 3.4),
  ],
  cuts: 'M31 48Q48 53 65 48M30 62Q48 67 66 62',
}

export const bag: Figure = {
  parts: [
    'M42 41Q22 52 23 67Q24 82 50 82Q76 82 77 67Q78 52 58 41Z',
    'M43 41L33 26Q40 30 44 24Q47 30 50 23Q53 30 56 24Q60 30 67 26L57 41Z',
    rrect(39, 37, 22, 7, 3.5),
  ],
  cuts: 'M45 47Q40 58 39 70M55 47Q60 58 61 70M50 48V60',
}

const LEFT_LINES = [40, 48, 56, 64, 72].map((y) => `M26 ${String(y)}Q37 ${String(y - 1.5)} 46 ${String(y + 1)}`).join('')
const RIGHT_LINES = [40, 48, 56, 64, 72].map((y) => `M54 ${String(y + 1)}Q63 ${String(y - 1.5)} 74 ${String(y)}`).join('')
export const epic: Figure = {
  parts: [
    'M49 32Q36 26 22 30V78Q36 74 49 81Z',
    'M51 32Q64 26 78 30V78Q64 74 51 81Z',
  ],
  holes: (LEFT_LINES + RIGHT_LINES)
    .split('M')
    .filter(Boolean)
    .map((seg) => {
      const nums = seg.match(/-?\d*\.?\d+/g)?.map(Number) ?? []
      const [x0 = 0, y0 = 0, , , x1 = 0, y1 = 0] = nums
      return bar(x0, y0, x1, y1, 2.2)
    })
    .join(''),
}

export const hammurabi: Figure = {
  parts: ['M29 81L31 42Q31 22 50 21Q69 22 69 42L71 81Z'],
  holes:
    circle(50, 35, 7.5) +
    hole(50, 35, 4.6) +
    around(8, (deg) => wedge(...polar(50, 35, 9.5, deg), 3.2, deg, 1)) +
    [49, 55, 61, 67, 73].map((y) => bar(35, y, 65, y, 2.2)).join('') +
    bar(32, 45, 68, 45, 1.6),
}

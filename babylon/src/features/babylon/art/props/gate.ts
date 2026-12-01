// The Ishtar Gate's facade in a 360 × 240 frame: the walls, the two towers, the
// arched middle, their stepped crenellations, the rosette bands and where the beasts walk.
import { circle, n } from '../geom'

/** A row of stepped merlons (three steps each) standing on `top`, from x0 to x1. */
function merlons(x0: number, x1: number, top: number, w: number, h: number, gap: number): string {
  const count = Math.floor((x1 - x0 + gap) / (w + gap))
  const start = x0 + (x1 - x0 - (count * (w + gap) - gap)) / 2
  let d = ''
  for (let i = 0; i < count; i++) {
    const x = start + i * (w + gap)
    const s = [0, w / 6, w / 3, (2 * w) / 3, (5 * w) / 6, w].map((v) => n(x + v))
    const y = [top, top - h / 3, top - (2 * h) / 3, top - h].map(n)
    d += `M${s[0] ?? ''} ${y[0] ?? ''}V${y[1] ?? ''}H${s[1] ?? ''}V${y[2] ?? ''}H${s[2] ?? ''}V${y[3] ?? ''}H${s[3] ?? ''}V${y[2] ?? ''}H${s[4] ?? ''}V${y[1] ?? ''}H${s[5] ?? ''}V${y[0] ?? ''}Z`
  }
  return d
}

/** A block of wall: a rectangle down to the frame's foot, crenellated on top. */
const block = (x0: number, x1: number, top: number, w: number, h: number) =>
  `M${n(x0)} ${n(top)}H${n(x1)}V242H${n(x0)}Z${merlons(x0 + 2, x1 - 2, top, w, h, 4)}`

export const WALL_L = block(-4, 76, 98, 12, 10)
export const WALL_R = block(284, 364, 98, 12, 10)
export const MIDDLE = block(126, 234, 62, 12, 11)
export const TOWER_L = block(70, 132, 38, 13, 13)
export const TOWER_R = block(228, 290, 38, 13, 13)

/** The doorway (dark, for whatever the screen puts in it) and the gold band round it. */
export const ARCH_C = { x: 180, y: 150, r: 27 } as const
export const DOOR = `M${n(ARCH_C.x - ARCH_C.r)} 242V${n(ARCH_C.y)}A${n(ARCH_C.r)} ${n(ARCH_C.r)} 0 0 1 ${n(ARCH_C.x + ARCH_C.r)} ${n(ARCH_C.y)}V242Z`
const R2 = ARCH_C.r + 9
export const ARCH_BAND = `M${n(ARCH_C.x - R2)} 242V${n(ARCH_C.y)}A${n(R2)} ${n(R2)} 0 0 1 ${n(ARCH_C.x + R2)} ${n(ARCH_C.y)}V242Z`

/** A band of small rosettes: their white discs and their gold hearts. */
function band(points: readonly (readonly [number, number])[], r: number): { petals: string; hearts: string } {
  return {
    petals: points.map(([x, y]) => circle(x, y, r)).join(''),
    hearts: points.map(([x, y]) => circle(x, y, r * 0.42)).join(''),
  }
}

const row = (x0: number, x1: number, y: number, step: number) => {
  const count = Math.floor((x1 - x0) / step)
  const start = x0 + (x1 - x0 - count * step) / 2 + step / 2
  return Array.from({ length: count }, (_, i) => [start + i * step, y] as const)
}

const archRosettes = Array.from({ length: 9 }, (_, i) => {
  const a = Math.PI + (i * Math.PI) / 8
  return [ARCH_C.x + (ARCH_C.r + 4.5) * Math.cos(a), ARCH_C.y + (ARCH_C.r + 4.5) * Math.sin(a)] as const
})
const sideRosettes = [0, 1, 2, 3, 4, 5].flatMap((i) => [
  [ARCH_C.x - ARCH_C.r - 4.5, ARCH_C.y + 12 + i * 15] as const,
  [ARCH_C.x + ARCH_C.r + 4.5, ARCH_C.y + 12 + i * 15] as const,
])

export const ROSETTES = band(
  [
    ...row(-4, 76, 104, 10),
    ...row(284, 364, 104, 10),
    ...row(126, 234, 68, 10),
    ...row(70, 132, 44, 10),
    ...row(228, 290, 44, 10),
  ],
  3.4,
)
export const ARCH_ROSETTES = band([...archRosettes, ...sideRosettes], 2.9)

/** Where the beasts walk: kind, x, y, width; `right` walks toward the door from the left. */
export type Beast = 'bull' | 'dragon'
export const PARADE: readonly (readonly [Beast, number, number, number, boolean])[] = [
  ['bull', 80, 54, 42, true],
  ['dragon', 80, 99, 42, true],
  ['bull', 80, 144, 42, true],
  ['dragon', 80, 189, 42, true],
  ['bull', 238, 54, 42, false],
  ['dragon', 238, 99, 42, false],
  ['bull', 238, 144, 42, false],
  ['dragon', 238, 189, 42, false],
  ['dragon', 16, 114, 44, true],
  ['bull', 16, 160, 44, true],
  ['dragon', 16, 206, 44, true],
  ['dragon', 300, 114, 44, false],
  ['bull', 300, 160, 44, false],
  ['dragon', 300, 206, 44, false],
  ['bull', 137, 77, 35, true],
  ['bull', 188, 77, 35, false],
]

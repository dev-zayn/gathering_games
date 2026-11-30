import { base, disc, turned } from './base'
import type { Part } from './lathe'
import { Solid } from './Solid'
import type { Tone } from './tones'

const RF = 30

/** The turret, its top cut into three merlons. */
const TURRET = 'M30 44V28H37.5V34.5H44V28H56V34.5H62.5V28H70V44Z'
const TURRET_SHADE = 'M57.5 44V34.5H62.5V28H70V44Z'
const TURRET_LIGHT = 'M32.5 30H35.2V42.5H32.5Z'

const PARTS: readonly Part[] = [
  { kind: 'shape', d: TURRET, shade: TURRET_SHADE, light: TURRET_LIGHT },
  disc(17, 43, 48),
  turned([14.5, 47.5], [15, 62, 16.5, 72, 19, 79]),
  ...base(RF),
]

/** The rook: a round tower with crenellations, 64 tall. */
export function Rook({ tone }: { tone: Tone }) {
  return <Solid tone={tone} parts={PARTS} />
}

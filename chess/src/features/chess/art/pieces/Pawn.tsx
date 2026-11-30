import { base, disc, stem } from './base'
import type { Part } from './lathe'
import { Solid } from './Solid'
import type { Tone } from './tones'

const RF = 28

const PARTS: readonly Part[] = [
  { kind: 'ball', cx: 50, cy: 48.5, r: 12.5 },
  disc(17.5, 58, 63.5),
  stem(9.5, 63, RF),
  ...base(RF),
]

/** The pawn: a ball on a collar on a flared stem, 56 tall. */
export function Pawn({ tone }: { tone: Tone }) {
  return <Solid tone={tone} parts={PARTS} />
}

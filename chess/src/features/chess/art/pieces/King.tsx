import { base, brassRing, disc, stem, turned } from './base'
import type { Part } from './lathe'
import { Solid } from './Solid'
import type { Tone } from './tones'

const RF = 31

const PARTS: readonly Part[] = [
  { kind: 'ball', cx: 50, cy: 11.6, r: 3.9 },
  // the onion dome
  turned([1.6, 14.8], [4.5, 17.5, 12.5, 17.5, 12.5, 23.2], [12.5, 26.8, 9.5, 29, 7, 29]),
  // the crown's cup, flaring up to its lip
  turned([14, 32], [13, 37, 9.5, 39, 9, 43]),
  disc(16.5, 28, 33),
  disc(19, 42.5, 48.5),
  brassRing(14, 48, 54.5),
  stem(10, 54, RF),
  ...base(RF),
]

/** The king: a crown's cup under a small onion dome and its ball, a brass band
 *  under the collar. The tallest piece, 84. */
export function King({ tone }: { tone: Tone }) {
  return <Solid tone={tone} parts={PARTS} />
}

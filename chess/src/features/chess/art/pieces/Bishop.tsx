import { base, disc, stem, turned } from './base'
import type { Part } from './lathe'
import { Solid } from './Solid'
import { seamOf, type Tone } from './tones'

const RF = 29

const PARTS: readonly Part[] = [
  { kind: 'ball', cx: 50, cy: 23.8, r: 3.8 },
  // the mitre
  turned([0, 26.5], [6.5, 28.5, 15.5, 33, 15.5, 40.5], [15.5, 46, 11.5, 49.5, 9, 50.5]),
  disc(12, 48.5, 52.5),
  disc(17, 52, 57.5),
  stem(9, 57, RF),
  ...base(RF),
]

/** The bishop: the classic mitre with its slit, 72 tall. */
export function Bishop({ tone }: { tone: Tone }) {
  return (
    <Solid tone={tone} parts={PARTS}>
      <path d="M58.8 32L47 42.5" fill="none" stroke={tone.rim} strokeWidth={seamOf(tone) + 0.6} />
    </Solid>
  )
}

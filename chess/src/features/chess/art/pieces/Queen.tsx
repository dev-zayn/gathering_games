import { base, brassRing, disc, stem } from './base'
import type { Part } from './lathe'
import { Solid } from './Solid'
import type { Tone } from './tones'

const RF = 30

/** The coronet: a flaring cup whose rim rises to five points. */
const CORONET =
  'M41 41C40.5 35 34.5 30.5 31 26L31.4 22.8L36.5 27.5L40.6 18.4L45.4 26.5L50 16.4L54.6 26.5L59.4 18.4L63.5 27.5L68.6 22.8L69 26C65.5 30.5 59.5 35 59 41Z'
const CORONET_SHADE = 'M55.6 41C56.1 35.5 60.8 31 64.2 27.3L68.6 22.8L69 26C65.5 30.5 59.5 35 59 41Z'
const CORONET_LIGHT = 'M43.2 40C42.6 35 38.8 31 35.6 27.8L36.8 27.4C40 31 44.2 35 45 40Z'

const PARTS: readonly Part[] = [
  { kind: 'shape', d: CORONET, shade: CORONET_SHADE, light: CORONET_LIGHT },
  { kind: 'ball', cx: 31.4, cy: 22.8, r: 3.7 },
  { kind: 'ball', cx: 68.6, cy: 22.8, r: 3.7 },
  { kind: 'ball', cx: 40.6, cy: 18.4, r: 4 },
  { kind: 'ball', cx: 59.4, cy: 18.4, r: 4 },
  { kind: 'ball', cx: 50, cy: 16.4, r: 4.4 },
  disc(18.5, 40.5, 46.5),
  brassRing(13, 46, 52.5),
  stem(9.5, 52, RF),
  ...base(RF),
]

/** The queen: a coronet of five balls, a brass band under the collar, 80 tall. */
export function Queen({ tone }: { tone: Tone }) {
  return <Solid tone={tone} parts={PARTS} />
}

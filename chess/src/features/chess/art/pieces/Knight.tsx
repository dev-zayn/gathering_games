import { base, disc } from './base'
import type { Part } from './lathe'
import { Solid } from './Solid'
import { seamOf, type Tone } from './tones'

const RF = 29

/** The Arabian horse's head and arched neck, facing left: chest, throat, jaw,
 *  the small muzzle, the dished face, the ear pricked. */
const HEAD =
  'M30 75C26.5 68 29 61.5 36 58C38.5 56.8 40.5 55.5 41.5 54C37 56.5 31 58.5 27 58.3C23.5 58.2 21.5 56.5 21.3 54.5C19.2 53 18.5 49.5 20 47C22.5 43 27 40 32 36.5C37 33 41 29.5 45 27.5L50.5 20.5Q55 23 55.5 28.5C65 32 72 40 73.5 51C75 61 73 68 70.5 75Z'
const HEAD_SHADE = 'M47 55C54.5 58 59 66 59.5 75H71C73 68 75 61 73.5 51C72 40 65 32 56 28.5C57 37 54 47 47 55Z'
const HEAD_LIGHT =
  'M21.5 47.5C24 43.5 28 40.5 32.5 37C37 33.6 40.5 30.6 44.5 28.6L45.8 30.2C42 32.3 38.5 35 34 38.6C29.5 42 25.8 45 23.6 48.6ZM30.6 73C28.6 67.5 30.6 62 35.6 59.3L37 60.6C33 63 31.6 67.5 33 73Z'

/** The mane: seven rounded locks swept back along the crest, from behind the ear
 *  down to the base, each tucked into the next. */
const MANE =
  'M53.5 27C53.5 24 63.9 24.3 62 29.5C63 26.7 72.9 31.7 69 35.5C71.1 33.4 78.6 41.9 73.5 44C76.3 42.9 81 53.1 75.5 53.5C78.5 53.3 81 63.7 75.5 63C78.5 63.4 78 74.2 73 72C75.7 73.2 72.5 76 70.5 75.5H64.5C66.5 64 66 52 62.5 44C60 38 57 33.5 52 30.5Z'
const LOCKS =
  'M62 29.5Q59.5 30.5 57.5 33.5M69 35.5Q64.5 36.5 61 39.5M73.5 44Q68.5 44.5 63.6 47.5M75.5 53.5Q70.5 53.5 65.8 56M75.5 63Q70.5 62.5 66.3 65M73 72Q69 71 65.6 73'

const PARTS: readonly Part[] = [
  { kind: 'shape', d: HEAD, shade: HEAD_SHADE, light: HEAD_LIGHT },
  { kind: 'shape', d: MANE, dark: true },
  disc(22, 73, 79.5),
  ...base(RF),
]

/** The knight: an Arabian horse's head with its mane, facing left, 70 tall. */
export function Knight({ tone }: { tone: Tone }) {
  const w = seamOf(tone)
  return (
    <Solid tone={tone} parts={PARTS}>
      <g fill="none" stroke={tone.rim} strokeWidth={w * 0.75}>
        <path d={LOCKS} />
        <path d="M48 37.5C54 41 54 50.5 46.5 54.5" />
        <path d="M23.2 47.6Q26.4 45.6 27.4 49.2" />
        <path d="M21 54.6Q24 55.4 27.2 54.4" />
        <path d="M50.5 24.5L52.5 27.5" />
      </g>
      <path d="M38.5 35.8Q42.5 31.4 47.5 33.9Q43 38.4 38.5 35.8Z" fill={tone.rim} stroke={tone.rim} strokeWidth={1} />
    </Solid>
  )
}

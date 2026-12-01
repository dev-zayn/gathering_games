import { INK, star } from '../kit'
import { P } from '../palette'
import { Bust } from './Bust'

const BERET = 'M33 33C27 28 31 19 44 16.5C58 14 72 18 72 26C72 30 68 32 62 32Z'
const BERET_SHADE = 'M60 16.5C67 18 72 21.5 72 26C72 30 68 32 62 32L58 32C63 28 64 21 60 16.5Z'
const BAND = 'M33 30.5Q50 34.5 66 30.5V35Q50 38.5 33 35Z'
/** A leaf for each collar, its tip up and out. */
const leaf = (x: number, flip: number) =>
  `M${String(x)} 68C${String(x - 5 * flip)} 66 ${String(x - 5 * flip)} 61 ${String(x + 1 * flip)} 58.5C${String(x + 4 * flip)} 62 ${String(x + 3 * flip)} 66 ${String(x)} 68Z`

/** الرائد: a major in a maroon beret with a gold star badge, level brows and a set
 *  mouth, a gold leaf on each collar. */
export function Major() {
  return (
    <Bust look={{ brows: 'level', mouth: 'set', hair: P.hair, lines: true }}>
      <g {...INK}>
        <path d={`${leaf(37, 1)}${leaf(63, -1)}`} fill={P.yellow} strokeWidth={1.6} />
        <path d={BERET} fill={P.redDeep} strokeWidth={2.6} />
        <path d={BERET_SHADE} fill={P.ink} stroke="none" opacity={0.3} />
        <path d="M36 24C39 20 44 18.5 50 18" fill="none" stroke={P.red} strokeWidth={2.4} opacity={0.8} />
        <path d={BAND} fill={P.ink} strokeWidth={2} />
        <path d={star(41, 26, 5, 6, 2.6, 0)} fill={P.yellow} strokeWidth={1.6} />
      </g>
    </Bust>
  )
}

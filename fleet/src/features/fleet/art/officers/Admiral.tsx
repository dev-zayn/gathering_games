import { INK, rect, star } from '../kit'
import { P } from '../palette'
import { Bust } from './Bust'

const CROWN = 'M26 31C26 21.5 37 16 50 16C63 16 74 21.5 74 31Z'
const CROWN_SHADE = 'M59 17C68 19 74 24 74 31H61C62 25 61 20 59 17Z'
const BAND = 'M32 28.5H68V35H32Z'
const VISOR = 'M32 34C39 41 61 41 68 34Z'
const LEAVES = 'M36 35.5Q39 38.5 43 38M44.5 38.3Q47.5 39 50 39M64 35.5Q61 38.5 57 38M55.5 38.3Q52.5 39 50 39'
const BOARDS = 'M15 67L30 62L32.5 67.5L17.5 72.5ZM85 67L70 62L67.5 67.5L82.5 72.5Z'
/** Three rows of three ribbons on the chest: where each lies, and its colour. */
const RIBBONS = [P.red, P.cyan, P.yellow, P.radar, P.white, P.redLit, P.yellow, P.cyanDeep, P.red].map(
  (c, i) => [rect(60 + (i % 3) * 5.2, 66 + Math.floor(i / 3) * 3.6, 5.2, 3.6), c] as const,
)

/** الأدميرال: an admiral in a white peaked cap with gold leaves on the peak and a
 *  gold badge, hard brows, a frown, grey at the temples, gold shoulder boards and
 *  three rows of ribbons. */
export function Admiral() {
  return (
    <Bust look={{ brows: 'stern', mouth: 'frown', hair: P.hairGrey, lines: true }}>
      <g {...INK}>
        <path d={BOARDS} fill={P.yellow} strokeWidth={1.8} />
        <path d="M21 66.5L23 71M25 65.2L27 69.6M79 66.5L77 71M75 65.2L73 69.6" fill="none" stroke={P.yellowDeep} strokeWidth={1.4} />
        {RIBBONS.map(([d, c]) => (
          <path key={d} d={d} fill={c} strokeWidth={0.9} />
        ))}
        <path d={CROWN} fill={P.white} strokeWidth={2.6} />
        <path d={CROWN_SHADE} fill={P.whiteDeep} stroke="none" />
        <path d={BAND} fill={P.uniformDeep} strokeWidth={2.2} />
        <path d={VISOR} fill={P.ink} strokeWidth={2.2} />
        <path d={LEAVES} fill="none" stroke={P.yellow} strokeWidth={1.8} />
        <path d="M44 31.5Q41 27 43.5 22.5M56 31.5Q59 27 56.5 22.5" fill="none" stroke={P.yellow} strokeWidth={1.8} />
        <path d={star(50, 27, 5, 5.4, 2.4, 0)} fill={P.yellow} strokeWidth={1.4} />
      </g>
    </Bust>
  )
}

import type { ReactNode } from 'react'
import { circle, INK } from '../kit'
import { P } from '../palette'

/** How a face looks: its brows (raised, level or drawn down hard), its mouth, its
 *  hair at the temples, and the lines of years. */
export interface Look {
  brows: 'raised' | 'level' | 'stern'
  mouth: 'smile' | 'set' | 'frown'
  hair: string
  lines?: boolean
}

const SHOULDERS = 'M6 96V84C8 71 18 64 32 61L42 58H58L68 61C82 64 92 71 94 84V96Z'
const SHOULDERS_SHADE = 'M58 58L68 61C82 64 92 71 94 84V96H60C62 76 61 64 58 58Z'
const SHOULDERS_LIT = 'M14 70C18 66 24 63 32 61L42 58H45L33 63C25 65 19 68 14 70Z'
const SHIRT = 'M42 58H58L50 74Z'
const TIE = 'M48 61H52L53.5 66L50 76L46.5 66Z'
const LAPELS = 'M42 58L50 76L58 58M42 58L37 64L46 70M58 58L63 64L54 70'
const NECK = 'M43 48H57V62Q50 65 43 62Z'
const FACE = 'M35 40C35 29 41 24 50 24C59 24 65 29 65 40C65 51 59 59 50 59C41 59 35 51 35 40Z'
const FACE_SHADE = 'M56 26C62 29 65 34 65 40C65 51 59 59 50 59C56 55 59 48 59 40C59 33 58 29 56 26Z'
const EARS = `${circle(35, 43, 4)}${circle(65, 43, 4)}`

const BROWS: Record<Look['brows'], string> = {
  raised: 'M40 35.5Q43.5 33.5 47 35M53 35Q56.5 33.5 60 35.5',
  level: 'M40 36.5H47M53 36.5H60',
  stern: 'M40 35L47.5 37.5M52.5 37.5L60 35',
}
const MOUTHS: Record<Look['mouth'], string> = {
  smile: 'M45 51Q50 54.5 55 51',
  set: 'M45.5 52H54.5',
  frown: 'M45 53Q50 50.5 55 53',
}

/** A head and shoulders in uniform, facing out: the headgear and insignia go on as
 *  children, over it. */
export function Bust({ look, children }: { look: Look; children?: ReactNode }) {
  return (
    <g {...INK}>
      <path d={SHOULDERS} fill={P.uniform} strokeWidth={2.6} />
      <path d={SHOULDERS_SHADE} fill={P.uniformDeep} stroke="none" />
      <path d={SHOULDERS_LIT} fill={P.uniformLit} stroke="none" />
      <path d={SHIRT} fill={P.white} strokeWidth={1.8} />
      <path d={TIE} fill={P.ink} stroke="none" />
      <path d={LAPELS} fill="none" stroke={P.uniformDeep} strokeWidth={1.8} />
      <path d={NECK} fill={P.skinDeep} strokeWidth={2.2} />
      <path d={EARS} fill={P.skin} strokeWidth={2.2} />
      <path d={FACE} fill={P.skin} strokeWidth={2.6} />
      <path d={FACE_SHADE} fill={P.skinDeep} stroke="none" opacity={0.6} />
      <path d="M36.5 33C37 28 39.5 25.5 42 25L41 37H37Z" fill={look.hair} stroke="none" />
      <path d="M63.5 33C63 28 60.5 25.5 58 25L59 37H63Z" fill={look.hair} stroke="none" />
      <path d={BROWS[look.brows]} fill="none" strokeWidth={2.4} stroke={look.hair === P.hairGrey ? P.whiteDeep : P.hair} />
      <path d={`${circle(43.5, 41, 1.9)}${circle(56.5, 41, 1.9)}`} fill={P.ink} stroke="none" />
      <path d="M50 42.5L48.3 48.2Q50 49.4 51.7 48.6" fill="none" stroke={P.skinDeep} strokeWidth={1.6} />
      <path d={MOUTHS[look.mouth]} fill="none" stroke={P.redDeep} strokeWidth={2} />
      {look.lines && <path d="M40 46.5Q41.5 49 41 52M60 46.5Q58.5 49 59 52M45.5 31.5H54.5" fill="none" stroke={P.skinDeep} strokeWidth={1.3} />}
      {children}
    </g>
  )
}

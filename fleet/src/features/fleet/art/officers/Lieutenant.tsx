import { INK, star } from '../kit'
import { P } from '../palette'
import { Bust } from './Bust'

const CROWN = 'M28 31C28 22 38 17.5 50 17.5C62 17.5 72 22 72 31Z'
const CROWN_SHADE = 'M58 18.5C66 20 72 24 72 31H60C61 26 60 21 58 18.5Z'
const BAND = 'M33 29H67V35H33Z'
const VISOR = 'M33 34C39 40 61 40 67 34Z'
const BOARDS = 'M17 66L29 62.5L31 66.5L19 70.5ZM83 66L71 62.5L69 66.5L81 70.5Z'

/** الملازم: a young lieutenant in a peaked cap with a small badge, eager brows and a
 *  smile, one gold bar on each shoulder board. */
export function Lieutenant() {
  return (
    <Bust look={{ brows: 'raised', mouth: 'smile', hair: P.hair }}>
      <g {...INK}>
        <path d={BOARDS} fill={P.uniformDeep} strokeWidth={1.8} />
        <path d="M22.5 64.6L24.6 68.9M77.5 64.6L75.4 68.9" fill="none" stroke={P.yellow} strokeWidth={2.4} />
        <path d={CROWN} fill={P.uniform} strokeWidth={2.6} />
        <path d={CROWN_SHADE} fill={P.uniformDeep} stroke="none" />
        <path d="M33 25C37 21.5 43 20 50 20" fill="none" stroke={P.uniformLit} strokeWidth={2.4} />
        <path d={BAND} fill={P.ink} strokeWidth={2.2} />
        <path d={VISOR} fill={P.ink} strokeWidth={2.2} />
        <path d="M40 36.5Q50 38.5 60 36.5" fill="none" stroke={P.steelLit} strokeWidth={1.2} />
        <path d={star(50, 27, 5, 4.6, 2, 0)} fill={P.yellow} strokeWidth={1.4} />
      </g>
    </Bust>
  )
}

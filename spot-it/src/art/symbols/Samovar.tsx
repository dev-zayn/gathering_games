import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The tall urn on its stem and foot, the chimney collar on top, the ears on
// its shoulders, the brass tap sticking out low at the front, and the little
// teapot that sits on the collar.
const FOOT = 'M36 81H64Q68 81 69 85L70 86Q70 89 67 89H33Q30 89 30 86L31 85Q32 81 36 81Z'
const STEM = 'M42 74H58L60 82H40Z'
const BODY = 'M36 33H64Q73 37 74 50Q74 66 62 76H38Q26 66 26 50Q27 37 36 33Z'
const SHADE = 'M62 76Q74 66 74 50Q73 41 68 36Q71 62 55 76Z'
const LIT = 'M32 44Q34 38 40 36Q36 44 36 58Z'
const COLLAR = 'M38 26H62L64 34H36Z'
const POT = 'M40 27Q36 19 42 14H58Q64 19 60 27Z'
const POT_LID = 'M44 14Q44 9 50 9Q56 9 56 14Z'
const SPOUT = 'M59 20L68 14'
const EARS = 'M30 39Q18 37 19 49M70 39Q82 37 81 49'
const TAP = 'M38 64H20V71'

/** سماور: the tall copper tea urn, its tap at the front, a teapot on top. */
export function Samovar({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={FOOT} fill={P.ink} transform="translate(0 3)" />
        <path d={EARS} fill="none" strokeWidth={9} />
        <path d={EARS} fill="none" stroke={P.brass} strokeWidth={3.5} />
        <path d={STEM} fill={P.copperDeep} />
        <path d={FOOT} fill={P.copper} />
        <path d={BODY} fill={P.copper} />
        <path d={SHADE} fill={P.copperDeep} stroke="none" />
        <path d={LIT} fill={P.copperLit} stroke="none" />
        <path d="M27 54H73" fill="none" stroke={P.copperDeep} strokeWidth={3.4} />
        <path d={BODY} fill="none" />
        <path d={TAP} fill="none" strokeWidth={10} />
        <path d={TAP} fill="none" stroke={P.brass} strokeWidth={4.5} />
        <path d="M26 60V64" fill="none" strokeWidth={9} />
        <path d="M26 60V64" fill="none" stroke={P.brassLit} strokeWidth={4} />
        <path d={COLLAR} fill={P.copperDeep} />
        <path d={SPOUT} fill="none" strokeWidth={6.5} />
        <path d={SPOUT} fill="none" stroke={P.teal} strokeWidth={2.2} />
        <path d={POT} fill={P.teal} />
        <path d="M44 18Q41 21 43 25" fill="none" stroke={P.tealLit} strokeWidth={2.4} />
        <path d={POT_LID} fill={P.tealLit} />
        <path d="M32 58Q31 48 35 42" fill="none" stroke={P.white} strokeWidth={2.4} />
      </g>
    </svg>
  )
}

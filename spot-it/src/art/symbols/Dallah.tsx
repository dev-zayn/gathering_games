import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The pot's waisted body (bowl, waist, flared collar), its foot, lip, domed lid
// and finial, and the long beak that curls up from the bowl.
const FOOT = 'M42 80H66Q70 80 71 84L72 86Q72 88 70 88H38Q36 88 36 86L37 84Q38 80 42 80Z'
const BODY = 'M42 82Q29 77 30 66Q31 56 47 50L41 41H67L61 50Q77 56 78 66Q79 77 66 82Z'
const LIP = 'M39 36H69Q72 36 72 38.5Q72 41 69 41H39Q36 41 36 38.5Q36 36 39 36Z'
const LID = 'M42 36Q42 22 54 20Q66 22 66 36Z'
const FINIAL = 'M54 7Q60 14 58 18Q56 21 54 21Q52 21 50 18Q48 14 54 7Z'
const BEAK = 'M38 77Q17 72 11 33Q10 28 14 29Q17 31 19 36Q27 58 41 61Z'
const HANDLE = 'M68 42Q86 40 85 55Q84 66 73 72'
const SHADE = 'M66 82Q79 77 78 66Q77 58 66 53Q71 66 61 82Z'
const LIT = 'M36 64Q37 57 46 54Q41 60 41 70Z'

/** دلّة: the Arab coffee pot in brass, its long beak and domed lid. */
export function Dallah({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={FOOT} fill={P.ink} transform="translate(0 3)" />
        <path d={HANDLE} fill="none" strokeWidth={10} />
        <path d={HANDLE} fill="none" stroke={P.brassDeep} strokeWidth={4} />
        <path d={BEAK} fill={P.brass} />
        <path d="M17 38Q24 58 37 66" fill="none" stroke={P.brassLit} strokeWidth={2.4} />
        <path d={FOOT} fill={P.brassDeep} />
        <path d={BODY} fill={P.brass} />
        <path d={SHADE} fill={P.brassDeep} stroke="none" />
        <path d={LIT} fill={P.brassLit} stroke="none" />
        <path d="M47 50H61" fill="none" stroke={P.brassDeep} strokeWidth={3.4} />
        <path d={BODY} fill="none" />
        <path d={LID} fill={P.brass} />
        <path d="M48 32Q48 26 53 24" fill="none" stroke={P.brassLit} strokeWidth={2.6} />
        <path d={LIP} fill={P.brassDeep} />
        <path d={FINIAL} fill={P.brassLit} />
        <path d="M37 70Q36 63 41 58" fill="none" stroke={P.white} strokeWidth={2.4} />
      </g>
    </svg>
  )
}

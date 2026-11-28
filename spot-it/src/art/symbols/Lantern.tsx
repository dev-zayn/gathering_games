import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// From the top: the dome, the cap's skirt, the glass, the base and the drop under it.
const DOME = 'M38 27Q39 17 50 17Q61 17 62 27Z'
const CAP = 'M26 36L35 26H65L74 36Z'
const GLASS = 'M30 36H70L65.5 72H34.5Z'
const MID = 'M43 36H57L55.5 72H44.5Z'
const BARS = 'M43 37L44.5 71M57 37L55.5 71'
const BASE = 'M31 71H69L64 80H36Z'
const DROP = 'M43 80H57L52.5 89Q50 91 47.5 89Z'

/** فانوس: a hanging lantern, a brass cap and frame round green glass. */
export function Lantern({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <circle cx={50} cy={13.5} r={4} fill="none" strokeWidth={8.5} />
        <circle cx={50} cy={13.5} r={4} fill="none" stroke={P.brass} strokeWidth={3} />
        <path d={DOME} fill={P.brass} />
        <path d={GLASS} fill={P.leafDeep} />
        <path d={MID} fill={P.leafLit} stroke="none" />
        <path d="M30 36H43L44.5 72H34.5Z" fill={P.leaf} stroke="none" />
        <path d={BARS} fill="none" strokeWidth={7} />
        <path d={BARS} fill="none" stroke={P.brass} strokeWidth={2.6} />
        <path d={GLASS} fill="none" />
        <path d="M49 42L48.5 56" fill="none" stroke={P.white} strokeWidth={2.6} />
        <path d={CAP} fill={P.brass} />
        <path d="M32 32.5H68" fill="none" stroke={P.brassLit} strokeWidth={2.2} />
        <path d={BASE} fill={P.brass} />
        <path d="M39 77H61" fill="none" stroke={P.brassDeep} strokeWidth={2.4} />
        <path d={DROP} fill={P.brassDeep} />
      </g>
    </svg>
  )
}

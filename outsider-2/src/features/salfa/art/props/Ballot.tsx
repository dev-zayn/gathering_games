import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, P } from '../ink'

const SLIP = 'M25 24H75Q78 24 78 27V79Q78 82 75 82H25Q22 82 22 79V27Q22 24 25 24Z'
const TICK = 'M33 55L45 67L71 37'

/** A folded paper vote with a mint tick: the "voted" marker on a seat. */
export function Ballot({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK} transform="rotate(-8 50 52)">
        <path d={SLIP} fill={P.ink} transform="translate(0 4)" />
        <path d={SLIP} fill={P.paper} />
        <path d="M22 27Q22 24 25 24H75Q78 24 78 27L74 49H26Z" fill={P.paperDeep} />
        <path d="M30 60H52M30 68H46M30 75H58" fill="none" stroke={P.floorDeep} strokeWidth={2.4} />
      </g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={TICK} stroke={P.ink} strokeWidth={15} />
        <path d={TICK} stroke={P.mint} strokeWidth={9} />
        <path d="M35.4 53.2L43.4 61.2" stroke={P.mintLit} strokeWidth={2.6} />
      </g>
    </svg>
  )
}

import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The goblet: a round shoulder under the head, the throat, the flared mouth below.
const BODY = 'M18 24Q18 46 36 58Q40 62 39 68Q38 78 25 85Q24 90 30 90H70Q76 90 75 85Q62 78 61 68Q60 62 64 58Q82 46 82 24Z'
const MOUTH = 'M25 85Q24 90 30 90H70Q76 90 75 85Q50 92 25 85Z'
const SKIN = 'M18 24A32 9 0 0 1 82 24A32 9 0 0 1 18 24Z'
const RIM = 'M18 24Q18 28 18.4 31Q50 42 81.6 31Q82 28 82 24Q50 37 18 24Z'
const BAND = 'M20.4 38Q50 50 79.6 38L77 46Q50 58 23 46Z'
const TEETH = 'M26 42L30 48L34 44L38 50L42 46L46 52L50 47L54 52L58 46L62 50L66 44L70 48L74 42'

/** دنبك: the goblet drum, copper with an inlaid band, a cream skin on top. */
export function Drum({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={MOUTH} fill={P.ink} transform="translate(0 3)" />
        <path d={BODY} fill={P.copper} />
        <path d="M72 52Q62 60 58 64Q57 72 60 80" fill="none" stroke={P.copperDeep} strokeWidth={4} />
        <path d="M26 50Q30 56 38 60" fill="none" stroke={P.copperLit} strokeWidth={4} />
        <path d={BAND} fill={P.copperDeep} />
        <path d={TEETH} fill="none" stroke={P.cream} strokeWidth={2.4} />
        <path d={RIM} fill={P.copperDeep} />
        <path d={MOUTH} fill={P.copperDeep} />
        <path d={SKIN} fill={P.cream} />
        <path d="M26 24A24 5.6 0 0 1 74 24" fill="none" stroke={P.creamDeep} strokeWidth={2.4} />
      </g>
    </svg>
  )
}

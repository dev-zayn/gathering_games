import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// Drawn lying flat, then turned on the diagonal: the ring head with its hole,
// the collar, and the shaft ending in a toothed bit.
const HEAD = 'M7 50a15 15 0 1 0 30 0a15 15 0 1 0 -30 0ZM16 50a6 6 0 1 0 12 0a6 6 0 1 0 -12 0Z'
const SHAFT = 'M35 45H84Q87 45 87 48V70H81.5V63H76V70H69V55H35Z'
const COLLAR = 'M37 41H44V59H37Z'
const TURN = 'translate(-1.5 -1.5) rotate(-45 50 50)'

/** مفتاح: an old long iron key, a ring for a head and a toothed bit. */
export function Key({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK} transform={TURN}>
        <path d={SHAFT} fill={P.stone} />
        <path d="M69 63H76V70H69ZM81.5 63H87V70H81.5Z" fill={P.stoneDeep} stroke="none" />
        <path d="M46 48.5H82" fill="none" stroke={P.stoneLit} strokeWidth={2.4} />
        <path d={SHAFT} fill="none" />
        <path d={HEAD} fill={P.stone} fillRule="evenodd" />
        <path d="M12 43.5Q15.5 38 22 37.5" fill="none" stroke={P.stoneLit} strokeWidth={2.6} />
        <path d="M32 56Q29.5 61 23 62" fill="none" stroke={P.stoneDeep} strokeWidth={2.6} />
        <path d={COLLAR} fill={P.stoneDeep} />
      </g>
    </svg>
  )
}

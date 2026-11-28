import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The canopy with its scalloped hem, its turmeric panels, the ribs, and the
// stick ending in a hooked handle.
const CANOPY = 'M12 52C12 28 29 15 50 15C71 15 88 28 88 52Q78.5 45 69 52Q59.5 45 50 52Q40.5 45 31 52Q21.5 45 12 52Z'
const PANEL_A = 'M50 15Q35 25 31 52Q40.5 45 50 52Z'
const PANEL_B = 'M50 15C71 15 88 28 88 52Q78.5 45 69 52Q65 25 50 15Z'
const RIBS = 'M50 15Q35 25 31 52M50 15V52M50 15Q65 25 69 52'
const STICK = 'M50 50V80Q50 88 42.5 88Q36 88 36 81'

/** شمسية: an open umbrella, teal and turmeric panels, a hooked handle. */
export function Umbrella({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={STICK} fill="none" strokeWidth={9} />
        <path d={STICK} fill="none" stroke={P.wood} strokeWidth={3.5} />
        <path d="M50 15V8" fill="none" strokeWidth={4.5} />
        <path d={CANOPY} fill={P.teal} />
        <path d={PANEL_A} fill={P.turmeric} stroke="none" />
        <path d={PANEL_B} fill={P.turmeric} stroke="none" />
        <path d="M19 37Q23 26 34 20" fill="none" stroke={P.tealLit} strokeWidth={3} />
        <path d={RIBS} fill="none" />
        <path d={CANOPY} fill="none" />
      </g>
    </svg>
  )
}

import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// A circle of 37 with one of 30 bitten out of its upper right; the inner edge shaded.
const MOON = 'M43.6 16.1A37 37 0 1 0 81.8 62.4A30 30 0 0 1 43.6 16.1Z'
const SHADE = 'M68.8 72A33.5 33.5 0 0 1 31.5 27.5'
const LIT = 'M37 79A29 29 0 0 1 19 46'

/** هلال: a fat crescent moon, pale gold with a cream edge. */
export function Crescent({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={MOON} fill={P.cream} />
        <path d={SHADE} fill="none" stroke={P.brassLit} strokeWidth={6} />
        <path d={LIT} fill="none" stroke={P.white} strokeWidth={4} />
        <path d={MOON} fill="none" />
      </g>
    </svg>
  )
}

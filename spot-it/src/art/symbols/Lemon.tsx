import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The pointed oval with a nub at each end, laid level and then tipped (TILT),
// its shadowed underside and lit top.
const LEMON = 'M10 50Q11 44 18 44C25 32 38 26 50 26C62 26 75 32 82 44Q89 44 90 50Q89 56 82 56C75 68 62 74 50 74C38 74 25 68 18 56Q11 56 10 50Z'
const UNDER = 'M18 56C28 62 38 64 50 64C62 64 72 62 82 56C75 68 62 74 50 74C38 74 25 68 18 56Z'
const LIT = 'M28 40C34 34 42 31 50 31C58 31 64 33 69 37C60 35 42 35 28 40Z'
const TILT = 'rotate(-28 50 50)'

/** ليمونة: a pointed yellow lemon, no leaf. */
export function Lemon({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <g transform="translate(0 3)">
          <path d={LEMON} fill={P.ink} transform={TILT} />
        </g>
        <g transform={TILT}>
          <path d={LEMON} fill={P.turmeric} />
          <path d={UNDER} fill={P.turmericDeep} stroke="none" />
          <path d={LIT} fill={P.turmericLit} stroke="none" />
          <path d={LEMON} fill="none" />
          <path d="M30 37Q40 31 52 30" fill="none" stroke={P.white} strokeWidth={2.6} />
        </g>
      </g>
    </svg>
  )
}

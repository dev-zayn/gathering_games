import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The diamond's four quarters, its cross of sticks, the tail and its two bows.
const KITE = 'M50 8L78 30L50 66L22 30Z'
const RED = 'M50 8L22 30H50ZM78 30L50 66V30Z'
const YELLOW = 'M50 8L78 30H50ZM22 30L50 66V30Z'
const TAIL = 'M50 66Q58 80 50 96'
const BOW = 'M0 0L-10 -6Q-11.5 0 -10 6ZM0 0L10 -6Q11.5 0 10 6Z'

/** طيّارة ورق: a paper kite in red and yellow quarters, bows on its tail. */
export function Kite({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK} transform="rotate(-14 50 50)">
        <path d={BOW} fill={P.sumac} transform="translate(53.6 77) rotate(-8)" />
        <path d={BOW} fill={P.turmeric} transform="translate(53.4 88.6) rotate(10)" />
        <path d={TAIL} fill="none" strokeWidth={3} />
        <path d={RED} fill={P.sumac} stroke="none" />
        <path d={YELLOW} fill={P.turmeric} stroke="none" />
        <path d="M30 26L40 18M58 54L66 44" fill="none" stroke={P.sumacLit} strokeWidth={3} />
        <path d="M50 8V66M22 30H78" fill="none" strokeWidth={2.6} />
        <path d={KITE} fill="none" />
      </g>
    </svg>
  )
}

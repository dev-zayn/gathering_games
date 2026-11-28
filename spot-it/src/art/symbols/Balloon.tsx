import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The balloon (rounder on top), its shadowed side, lit cheek and shine, the
// knot under it and the wavy string.
const BALLOON = 'M50 8C68 8 80 22 79 40C78 56 64 66 50 68C36 66 22 56 21 40C20 22 32 8 50 8Z'
const SHADE = 'M50 68C64 66 78 56 79 40C80 30 76 22 70 16Q78 46 52 64Q44 68 40 66Q45 68 50 68Z'
const LIT = 'M28 32Q32 18 46 14Q34 24 34 42Z'
const KNOT = 'M45 74L50 67L55 74Q50 76 45 74Z'
const STRING = 'M50 75Q42 80 50 85Q58 90 50 94'

/** بالون: a round teal party balloon with its knot and wavy string. */
export function Balloon({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={STRING} fill="none" />
        <path d={KNOT} fill={P.tealDeep} />
        <path d={BALLOON} fill={P.teal} />
        <path d={SHADE} fill={P.tealDeep} stroke="none" />
        <path d={LIT} fill={P.tealLit} stroke="none" />
        <path d={BALLOON} fill="none" />
        <path d="M30 40Q29 28 36 21" fill="none" stroke={P.white} strokeWidth={3} />
      </g>
    </svg>
  )
}

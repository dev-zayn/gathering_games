import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P, str } from '../ink'

// The wedge's outline (tip up, the rind's curve at the bottom), the pale band
// inside the rind, the red flesh above it, and the black seeds.
const WEDGE = 'M50 12L87 64Q50 100 13 64Z'
const PALE = 'M50 12L84 59.5Q50 92 16 59.5Z'
const FLESH = 'M50 12L81.6 56Q50 86 18.4 56Z'
const LIT = 'M48 20L24 54Q28 58 34 60Z'
// Each seed: x, y and its turn, pointing up at the tip.
const SEED = 'M0 -4Q2.6 0 0 4Q-2.6 0 0 -4Z'
const SEEDS = [
  [50, 30, 0],
  [41, 44, -18],
  [59, 44, 18],
  [32, 58, -32],
  [50, 58, 0],
  [68, 58, 32],
] as const

/** رگية: a wedge of watermelon, red flesh, green rind, black seeds. */
export function Watermelon({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={WEDGE} fill={P.ink} transform="translate(0 3)" />
        <path d={WEDGE} fill={P.leaf} />
        <path d="M18 67Q50 95 82 67" fill="none" stroke={P.leafDeep} strokeWidth={3} />
        <path d={PALE} fill={P.pistachioLit} stroke="none" />
        <path d={FLESH} fill={P.sumac} stroke="none" />
        <path d={LIT} fill={P.sumacLit} stroke="none" />
        <path d={WEDGE} fill="none" />
        {SEEDS.map(([x, y, a]) => (
          <path key={str`${x} ${y}`} d={SEED} fill={P.ink} stroke="none" transform={str`translate(${x} ${y}) rotate(${a})`} />
        ))}
        <path d="M45 24L33 41" fill="none" stroke={P.white} strokeWidth={2.4} />
      </g>
    </svg>
  )
}

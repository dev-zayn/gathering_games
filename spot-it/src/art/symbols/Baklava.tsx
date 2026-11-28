import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P, str } from '../ink'

// One diamond piece seen from above and in front: the whole outline, its two
// front faces striped with flaky pastry layers, the syrupy top with its
// shine, and the chopped pistachio heaped in the middle.
const PIECE = 'M10 43L50 26L90 43L90 61L50 78L10 61Z'
const TOP = 'M10 43L50 26L90 43L50 60Z'
const RIGHT = 'M50 60L90 43L90 61L50 78Z'
const LAYERS = 'M10 47.5L50 64.5L90 47.5M10 52L50 69L90 52M10 56.5L50 73.5L90 56.5'
const SHINE = 'M23 42L42 34'
const NUTS = [
  [42, 43, 4.6, P.pistachio],
  [52, 39, 4.4, P.pistachioLit],
  [59, 45, 4.4, P.pistachio],
  [50, 48, 4.8, P.pistachioDeep],
] as const

/** بقلاوة: one golden diamond of baklava, pistachio heaped on top. */
export function Baklava({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={PIECE} fill={P.ink} transform="translate(0 3)" />
        <path d={PIECE} fill={P.brassLit} />
        <path d={RIGHT} fill={P.brass} stroke="none" />
        <path d={LAYERS} fill="none" stroke={P.brassDeep} strokeWidth={2.8} />
        <path d={TOP} fill={P.brass} />
        <path d={SHINE} fill="none" stroke={P.brassLit} strokeWidth={4} />
        <path d={PIECE} fill="none" />
        <path d="M50 60V78" fill="none" />
        {NUTS.map(([x, y, r, c]) => (
          <circle key={str`${x} ${y}`} cx={x} cy={y} r={r} fill={c} strokeWidth={2.4} />
        ))}
      </g>
    </svg>
  )
}

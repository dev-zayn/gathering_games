import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// A five-point star, and the left half of each point lit.
const STAR = 'M50 12L61.2 37.6L89 40.3L68.1 58.9L74.1 86.2L50 72L25.9 86.2L31.9 58.9L11 40.3L38.8 37.6Z'
const FACETS = 'M50 53L38.8 37.6L50 12ZM50 53L61.2 37.6L89 40.3ZM50 53L68.1 58.9L74.1 86.2ZM50 53L50 72L25.9 86.2ZM50 53L31.9 58.9L11 40.3Z'

/** نجمة: a chunky gold star, its points cut into a lit and a shaded half. */
export function Star({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={STAR} fill={P.brass} />
        <path d={FACETS} fill={P.brassLit} stroke="none" />
        <path d={STAR} fill="none" />
        <path d="M47 22L44 32" stroke={P.white} strokeWidth={3} />
      </g>
    </svg>
  )
}

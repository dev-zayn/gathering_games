import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// Eight chunky rays as one star, the disc over them.
const RAYS = 'M50 9L59.9 26L79 21L74 40.1L91 50L74 59.9L79 79L59.9 74L50 91L40.1 74L21 79L26 59.9L9 50L26 40.1L21 21L40.1 26Z'
const LIT = 'M36 52A14 14 0 0 1 48 36'

/** شمس: the noon sun, a yellow disc in a ring of orange rays, no face. */
export function Sun({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={RAYS} fill={P.orange} />
        <circle cx={50} cy={50} r={24} fill={P.turmeric} />
        <path d="M70 46A20 20 0 0 1 46 70" fill="none" stroke={P.turmericDeep} strokeWidth={4} />
        <path d={LIT} fill="none" stroke={P.turmericLit} strokeWidth={5} />
      </g>
    </svg>
  )
}

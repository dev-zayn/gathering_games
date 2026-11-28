import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// A pentagon in the middle, five more cut by the ball's edge, the seams between.
const MIDDLE = 'M50 37.5L61.9 46.1L57.3 60.1L42.7 60.1L38.1 46.1Z'
const EDGES = 'M50 22.5L38.6 14.2L38.8 13.7A38 38 0 0 1 61.2 13.7L61.4 14.2ZM76.2 41.5L80.5 28.1L81 28.1A38 38 0 0 1 88 49.5L87.6 49.8ZM66.2 72.2L80.3 72.2L80.4 72.8A38 38 0 0 1 62.2 86L61.8 85.7ZM33.8 72.2L38.2 85.7L37.8 86A38 38 0 0 1 19.6 72.8L19.7 72.2ZM23.8 41.5L12.4 49.8L12 49.5A38 38 0 0 1 19 28.1L19.5 28.1Z'
const SEAMS = 'M50 37.5L50 22.5M61.9 46.1L76.2 41.5M57.3 60.1L66.2 72.2M42.7 60.1L33.8 72.2M38.1 46.1L23.8 41.5M61.4 14.2L80.5 28.1M87.6 49.8L80.3 72.2M61.8 85.7L38.2 85.7M19.7 72.2L12.4 49.8M19.5 28.1L38.6 14.2'
const SHADE = 'M86 38A38 38 0 0 1 38 86Q78 80 86 38Z'

/** طوبة: a black-and-white football, pentagons and seams. */
export function Football({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <circle cx={50} cy={50} r={38} fill={P.ink} transform="translate(0 3)" />
        <circle cx={50} cy={50} r={38} fill={P.white} />
        <path d={SHADE} fill={P.stoneLit} stroke="none" />
        <path d={SEAMS} fill="none" stroke={P.nightLit} strokeWidth={2} />
        <path d={EDGES} fill={P.night} stroke={P.night} strokeWidth={1.6} />
        <path d={MIDDLE} fill={P.night} stroke={P.night} strokeWidth={1.6} />
        <path d="M45 44L48 42" stroke={P.nightLit} strokeWidth={2.4} />
        <circle cx={50} cy={50} r={38} fill="none" />
      </g>
    </svg>
  )
}

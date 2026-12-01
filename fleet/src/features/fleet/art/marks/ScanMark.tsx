import { cn } from '@/lib/utils'
import { arc, circle, INK } from '../kit'
import { P } from '../palette'

/** The outer ring broken into four arcs, the gaps on the diagonals. */
const OUTER = [0, 90, 180, 270].map((a) => arc(50, 50, 39, a - 32, a + 32)).join('')

/** A scan's ping: a cyan dot with a ring and a broken outer ring, the radar's echo. */
export function ScanMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g {...INK} fill="none">
        <path d={OUTER} strokeWidth={12} />
        <path d={circle(50, 50, 22)} strokeWidth={14} />
        <path d={circle(50, 50, 9)} fill={P.ink} strokeWidth={6} />
        <path d={OUTER} stroke={P.cyan} strokeWidth={6} opacity={0.75} />
        <path d={circle(50, 50, 22)} stroke={P.cyan} strokeWidth={7.5} />
        <path d={circle(50, 50, 9)} fill={P.cyan} stroke="none" />
        <path d={circle(47.5, 47.5, 3.4)} fill={P.white} stroke="none" />
      </g>
    </svg>
  )
}

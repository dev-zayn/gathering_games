import { cn } from '@/lib/utils'
import { circle, INK, star } from '../kit'
import { P } from '../palette'

const SPIKES = [46, 39, 47, 37, 44, 41, 47, 38, 45, 40, 43]
const DIPS = [26, 23, 27, 24, 25, 22, 26, 24, 23, 25, 24]
const burst = (k: number, dx = 0, dy = 0) =>
  star(50 + dx, 52 + dy, 11, SPIKES.map((r) => r * k), DIPS.map((r) => r * k), -8)

/** A hit: a red burst of fire on the cell, orange inside it, a white-hot heart. */
export function HitMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g {...INK}>
        <path d={burst(1)} fill={P.red} stroke="none" />
        <path d={burst(0.66, 0.5, 1)} fill={P.orange} stroke="none" />
        <path d={burst(0.4, 0.5, 1.6)} fill={P.yellowLit} stroke="none" />
        <path d={circle(50, 53, 6)} fill={P.white} stroke="none" />
        <path d={burst(1)} fill="none" strokeWidth={6} />
      </g>
    </svg>
  )
}

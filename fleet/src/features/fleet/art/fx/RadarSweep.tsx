import { cn } from '@/lib/utils'
import { arc, circle, INK, polar, rivet } from '../kit'
import { P } from '../palette'
import { Scope } from './Scope'

const SCREWS = [45, 135, 225, 315].map((deg) => {
  const [x, y] = polar(50, 50, 45, deg)
  return rivet(x, y, 2.4)
})

/** A round radar screen in its steel bezel: rings, a grid, echoes and the sweep,
 *  which turns only under `.live`. */
export function RadarSweep({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g {...INK}>
        <path d={circle(50, 50, 48)} fill={P.steel} strokeWidth={3} />
        <path d={arc(50, 50, 45.5, 280, 440)} fill="none" stroke={P.steelLit} strokeWidth={3.5} />
        <path d={arc(50, 50, 45.5, 120, 240)} fill="none" stroke={P.panel} strokeWidth={3.5} />
        {SCREWS.map((s) => (
          <g key={s.d} stroke="none">
            <path d={s.d} fill={P.panelDeep} />
            <path d={s.lit} fill={P.steelLit} />
          </g>
        ))}
        <Scope cx={50} cy={50} r={40} blips={[[48, 0.6], [212, 0.42], [128, 0.8]]} />
        <path d={circle(50, 50, 40)} fill="none" strokeWidth={2.6} />
      </g>
    </svg>
  )
}

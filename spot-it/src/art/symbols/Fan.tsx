import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The woven flag fixed along its stick, its far edge rounded: jute palm leaf
// with diagonal bands of teal and sumac woven across it (each band cut to the
// flag), the weave's ticks, then the stick and its knob.
const FLAG = 'M30 14H74Q88 22 88 41Q88 60 74 68H30Z'
const BANDS = [
  ['M42 14H54L30 38V26Z', P.teal],
  ['M66 14H74L76.4 15.6L30 62V50Z', P.sumac],
  ['M82.5 21.5Q85 25 86.4 29.6L48 68H36Z', P.teal],
  ['M88 40Q88 48 85.9 54.1L72 68H60Z', P.sumac],
] as const
const WEAVE = 'M36 20L42 26M48 32L54 38M60 44L66 50M72 56L78 62M48 20L54 26M60 32L66 38M72 44L78 50M36 32L42 38M48 44L54 50M60 56L66 62'
const STICK = 'M28 10V92'

/** مهفّة: the woven palm-leaf hand fan, banded teal and red, on its stick. */
export function Fan({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={FLAG} fill={P.jute} />
        {BANDS.map(([d, c]) => (
          <path key={d} d={d} fill={c} stroke="none" />
        ))}
        <path d={WEAVE} fill="none" stroke={P.juteDeep} strokeWidth={2} />
        <path d={FLAG} fill="none" />
        <path d={STICK} fill="none" strokeWidth={10} />
        <path d={STICK} fill="none" stroke={P.wood} strokeWidth={4.5} />
        <circle cx={28} cy={10} r={4.5} fill={P.woodLit} />
      </g>
    </svg>
  )
}

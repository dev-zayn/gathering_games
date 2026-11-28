import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// One half drawn upright about its pivot (0,0): the steel blade above, the stem
// and the looped handle below. The two halves cross at the pivot, opened wide.
const BLADE = 'M-7 4L-5.5 -18Q-3 -34 1.5 -42Q8 -28 7.5 4Z'
const BLADE_LIT = 'M3.5 -4L3.5 -22Q3.5 -30 2 -35'
const STEM = 'M-4 2H4V19H-4Z'
const LOOP = 'M-11 29a11 11 0 1 0 22 0a11 11 0 1 0 -22 0ZM-5.5 29a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0Z'
const HALVES = ['translate(50 49) rotate(28)', 'translate(50 49) rotate(-28)']

/** مقص: open scissors, steel blades and orange looped handles. */
export function Scissors({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        {HALVES.map((t) => (
          <g key={t} transform={t}>
            <path d={STEM} fill={P.orange} />
            <path d={LOOP} fill={P.orange} fillRule="evenodd" />
            <path d="M-7.5 24Q-5 19.5 0 19.5" fill="none" stroke={P.orangeLit} strokeWidth={2.4} />
            <path d="M7.5 35Q5 38.5 0 38.5" fill="none" stroke={P.orangeDeep} strokeWidth={2.4} />
            <path d={BLADE} fill={P.stone} />
            <path d={BLADE_LIT} fill="none" stroke={P.stoneLit} strokeWidth={2.6} />
          </g>
        ))}
        <circle cx={50} cy={49} r={4} fill={P.stoneDeep} />
      </g>
    </svg>
  )
}

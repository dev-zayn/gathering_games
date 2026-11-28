import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P, str } from '../ink'

// The yellow stalk and the strands it fans into, then the dates hanging off
// them: x, y, the turn of each one's long axis, back ones in the darker brown.
const STALK = 'M57 8Q55 18 50 27'
const STRANDS = 'M50 27Q34 33 26 52M50 27Q44 46 42 66M50 27Q56 46 58 66M50 27Q66 33 74 52'
const SHINE = 'M-3.5 -5Q-4.5 -1 -3.5 3'
const DATES = [
  [36, 41, 40, P.woodDeep],
  [64, 41, -40, P.woodDeep],
  [50, 45, 0, P.woodDeep],
  [28, 59, 22, P.woodDeep],
  [72, 59, -22, P.woodDeep],
  [42, 61, 12, P.sumacDeep],
  [58, 61, -12, P.sumacDeep],
  [42, 77, 10, P.sumacDeep],
  [58, 77, -10, P.sumacDeep],
] as const

/** تمر: a bunch of shiny dark dates hanging from a yellow stalk. */
export function Dates({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={STRANDS} fill="none" strokeWidth={8} />
        <path d={STRANDS} fill="none" stroke={P.turmeric} strokeWidth={3.2} />
        <path d={STALK} fill="none" strokeWidth={11} />
        <path d={STALK} fill="none" stroke={P.turmeric} strokeWidth={5.5} />
        {DATES.map(([x, y, a, c]) => (
          <g key={str`${x} ${y}`} transform={str`translate(${x} ${y}) rotate(${a})`}>
            <ellipse rx={8} ry={11.5} fill={c} />
            <path d={SHINE} fill="none" stroke={c === P.sumacDeep ? P.sumacLit : P.woodLit} strokeWidth={2.6} />
          </g>
        ))}
        <circle cx={50} cy={27} r={4} fill={P.turmericLit} />
      </g>
    </svg>
  )
}

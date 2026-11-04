import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, str } from './ink'

const COLUMNS = [10, 30, 50, 70, 90] as const
const RAILS = [13, 87] as const

/** Jail bars: an iron grid that fills the viewBox edge to edge, riveted where it crosses. */
export function Bars({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        {COLUMNS.map((x) => (
          <g key={x}>
            <path d={str`M${x - 4} -4H${x + 4}V104H${x - 4}Z`} fill="#5c6875" />
            <path d={str`M${x - 2} -4V104`} fill="none" stroke="#b6c0cb" strokeWidth={2} />
          </g>
        ))}
        {RAILS.map((y) => (
          <g key={y}>
            <path d={str`M-4 ${y - 6}H104V${y + 6}H-4Z`} fill="#4a5360" />
            <path d={str`M-4 ${y - 3.5}H104`} fill="none" stroke="#8d9aa8" strokeWidth={2} />
          </g>
        ))}
        {RAILS.map((y) =>
          COLUMNS.map((x) => <circle key={str`${y}-${x}`} cx={x} cy={y} r={3.2} fill="#d3dae2" strokeWidth={1.8} />),
        )}
      </g>
    </svg>
  )
}

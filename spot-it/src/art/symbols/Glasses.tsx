import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// Seen from the front and a little above: the temples reaching back from the
// hinges, two round lenses side by side, the bridge arched between them.
const LENSES = [
  { key: 'l', cx: 30, glint: 'M24 58Q25 53.5 29.5 52.5' },
  { key: 'r', cx: 70, glint: 'M64 58Q65 53.5 69.5 52.5' },
]
const BRIDGE = 'M44 56Q50 49 56 56'
const TEMPLES = 'M15 52L21 22Q22 18 26 19M85 52L79 22Q78 18 74 19'

/** مناظر: round black-frame glasses, light-blue lenses with a glint. */
export function Glasses({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={TEMPLES} fill="none" strokeWidth={9} />
        <path d={TEMPLES} fill="none" stroke={P.nightLit} strokeWidth={3.5} />
        <path d={BRIDGE} fill="none" strokeWidth={10} />
        <path d={BRIDGE} fill="none" stroke={P.night} strokeWidth={4.5} />
        {LENSES.map((l) => (
          <g key={l.key}>
            <circle cx={l.cx} cy={60} r={15} fill={P.sky} strokeWidth={10.5} />
            <circle cx={l.cx} cy={60} r={15} fill="none" stroke={P.night} strokeWidth={4.5} />
            <path d={l.glint} fill="none" stroke={P.white} strokeWidth={3} />
          </g>
        ))}
      </g>
    </svg>
  )
}

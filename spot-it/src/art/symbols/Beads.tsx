import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P, str } from '../ink'

// Eleven beads round an oval, the gap at its foot filled by the long head bead
// (الإمام), and the tassel hanging from it.
const BEADS = Array.from({ length: 11 }, (_, i) => {
  const a = ((i + 1) * Math.PI) / 6
  const x = Math.round((50 + 30 * Math.sin(a)) * 10) / 10
  const y = Math.round((35 + 19 * Math.cos(a)) * 10) / 10
  return { key: str`${x},${y}`, x, y }
})
const IMAM = 'M50 52.5Q55.5 52.5 55.5 60Q55.5 67.5 50 67.5Q44.5 67.5 44.5 60Q44.5 52.5 50 52.5Z'
const TASSEL = 'M50 68L41 88Q50 92 59 88Z'

/** سبحة: prayer beads, a loop of round amber beads with a long tassel. */
export function Beads({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={TASSEL} fill={P.orangeDeep} />
        <path d="M47 74L45 87M53 74L55 87M50 72V88" fill="none" stroke={P.orange} strokeWidth={2.2} />
        <path d={TASSEL} fill="none" />
        {BEADS.map((b) => (
          <g key={b.key}>
            <circle cx={b.x} cy={b.y} r={6.6} fill={P.orange} />
            <circle cx={b.x - 2} cy={b.y - 2} r={1.9} fill={P.orangeLit} stroke="none" />
          </g>
        ))}
        <path d={IMAM} fill={P.orangeDeep} />
        <path d="M48 56V61" fill="none" stroke={P.orangeLit} strokeWidth={2.2} />
      </g>
    </svg>
  )
}

import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// Two thick cords stacked, seen from a little above (the lower ring first, the
// upper over it), and the two tails hanging behind with their tassels.
const LOW = 'M16 51a34 15 0 1 0 68 0a34 15 0 1 0 -68 0'
const HIGH = 'M16 35a34 15 0 1 0 68 0a34 15 0 1 0 -68 0'
const TAILS = 'M66 65Q66 72 63 78M74 62Q76.5 69 77 76'
const TASSELS = 'M58 76H68L70 88H56ZM72 74H82L85 86H71Z'
const FRONT_LIT = 'M24 45Q34 50 50 50.5'
const RINGS = [
  { key: 'low', d: LOW, lit: 'translate(0 16)' },
  { key: 'high', d: HIGH, lit: undefined },
]

/** عگال: the black double-cord head ring, two tails with tassels behind. */
export function Agal({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={TAILS} fill="none" strokeWidth={9} />
        <path d={TAILS} fill="none" stroke={P.nightLit} strokeWidth={3.5} />
        <path d={TASSELS} fill={P.night} />
        <path d="M61 79L60 86M65 79L66 86M75 77L74.5 84M79 77L80 84" fill="none" stroke={P.nightLit} strokeWidth={2} />
        {RINGS.map((r) => (
          <g key={r.key}>
            <path d={r.d} fill="none" strokeWidth={13} />
            <path d={r.d} fill="none" stroke={P.night} strokeWidth={7} />
            <path d={FRONT_LIT} fill="none" stroke={P.nightLit} strokeWidth={3} transform={r.lit} />
          </g>
        ))}
      </g>
    </svg>
  )
}

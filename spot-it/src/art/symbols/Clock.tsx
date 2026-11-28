import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// A bell (turned onto each shoulder), the feet, and the two hands.
const BELL = 'M-13 3Q-13 -12 0 -12Q13 -12 13 3Z'
const FEET = 'M29 76L22 89H33L39 81ZM71 76L78 89H67L61 81Z'
const HANDS = 'M50 56V40M50 56L61 62'
const BELLS = ['translate(29 28) rotate(-38)', 'translate(71 28) rotate(38)']

/** منبّه: a teal alarm clock, two bells on top, a white face, little feet. */
export function Clock({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        {BELLS.map((t) => (
          <g key={t} transform={t}>
            <path d={BELL} fill={P.teal} />
            <path d="M-7 -4Q-5 -8 0 -8.5" fill="none" stroke={P.tealLit} strokeWidth={2.6} />
          </g>
        ))}
        <path d="M44 17H56" fill="none" strokeWidth={4.5} />
        <path d="M50 17V26" fill="none" strokeWidth={4.5} />
        <path d={FEET} fill={P.ink} transform="translate(0 3)" />
        <path d={FEET} fill={P.tealDeep} />
        <circle cx={50} cy={55} r={29} fill={P.teal} />
        <path d="M71 76A29 29 0 0 1 24 70A27 25 0 0 0 71 76Z" fill={P.tealDeep} stroke="none" />
        <path d="M30 42Q34 33 43 29" fill="none" stroke={P.tealLit} strokeWidth={3} />
        <circle cx={50} cy={56} r={20} fill={P.white} />
        <path d="M50 40V43M66 56H63M50 72V69M34 56H37" fill="none" strokeWidth={2.6} />
        <path d={HANDS} fill="none" strokeWidth={4} />
        <circle cx={50} cy={56} r={2.8} fill={P.sumac} strokeWidth={2} />
      </g>
    </svg>
  )
}

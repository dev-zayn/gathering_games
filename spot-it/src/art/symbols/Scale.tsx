import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The foot, the post and the beam, and the left pan on its chains (the right is its mirror).
const FOOT = 'M30 88Q30 79 41 78H59Q70 79 70 88Z'
const POST = 'M45.5 24H54.5V80H45.5Z'
const BEAM = 'M16 19H84Q89 19 89 24Q89 29 84 29H16Q11 29 11 24Q11 19 16 19Z'
const PAN = 'M10 57H38Q38 72 24 72Q10 72 10 57Z'
const CHAINS = 'M24 27L12.5 57M24 27L35.5 57'
const MIRROR = 'matrix(-1 0 0 1 100 0)'

/** ميزان: the shop's brass balance, two pans hanging level from its beam. */
export function Scale({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={FOOT} fill={P.ink} transform="translate(0 3)" />
        <path d={FOOT} fill={P.brass} />
        <path d="M37 84H63" fill="none" stroke={P.brassLit} strokeWidth={2.4} />
        <path d={POST} fill={P.brass} />
        <path d="M50.5 30V78" fill="none" stroke={P.brassDeep} strokeWidth={4} />
        {[undefined, MIRROR].map((t) => (
          <g key={t ?? 'left'} transform={t}>
            <path d={CHAINS} fill="none" strokeWidth={3.4} />
            <path d={PAN} fill={P.brass} />
            <path d="M14.5 65Q18 69.5 24 69.5Q30 69.5 33.5 65Z" fill={P.brassDeep} stroke="none" />
            <path d="M14 60.5H34" fill="none" stroke={P.brassLit} strokeWidth={2.4} />
          </g>
        ))}
        <path d={BEAM} fill={P.brass} />
        <path d="M16 22.6H84" fill="none" stroke={P.brassLit} strokeWidth={2.2} />
        <circle cx={50} cy={16} r={6} fill={P.brass} />
        <circle cx={50} cy={24} r={2.6} fill={P.brassDeep} />
      </g>
    </svg>
  )
}

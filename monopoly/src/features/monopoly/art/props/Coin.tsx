import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK } from './ink'

const FRONDS = 'M50 48C44 35 30 33 22 42M50 48C56 35 70 33 78 42M50 48C42 42 30 46 28 58M50 48C58 42 70 46 72 58M50 48C48 36 50 28 55 22'

/** A dinar in gold with the palm struck on its face. `spin` keeps it turning in the air. */
export function Coin({ spin = false, className, style }: { spin?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', spin && 'art-once', className)} style={style} aria-hidden>
      <g {...INK} className={cn(spin && 'pr-coin-spin')}>
        <circle cx={50} cy={50} r={45} fill="#e3b23c" strokeWidth={3} />
        {/* the milled edge */}
        <circle cx={50} cy={50} r={40} fill="none" stroke="#8d6418" strokeWidth={4} strokeDasharray="1 5.3" />
        {/* the struck face */}
        <circle cx={50} cy={50} r={33} fill="#f5cf5e" strokeWidth={2.5} />
        <path d="M22 44C25 30 37 20 50 20C60 20 67 24 72 29C58 25 34 28 22 44Z" fill="#ffe89a" stroke="none" />
        {/* the palm */}
        <path d="M47 48L45 76H55L53 48Z" fill="#8d6418" stroke="none" />
        <path d={FRONDS} fill="none" stroke="#8d6418" strokeWidth={5.5} />
        <circle cx={42} cy={54} r={2.8} fill="#8d6418" stroke="none" />
        <circle cx={58} cy={54} r={2.8} fill="#8d6418" stroke="none" />
      </g>
    </svg>
  )
}

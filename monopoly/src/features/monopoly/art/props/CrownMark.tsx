import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK } from './ink'

/** A chunky gold crown, for the top of a leaderboard and a won game. */
export function CrownMark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d="M16 82L8 34L30 52L50 20L70 52L92 34L84 82Z" fill="#e3b23c" />
        <path d="M70 52L92 34L84 82H60C66 74 70 64 70 52Z" fill="#b98820" stroke="none" />
        <path d="M18 44L30 58L50 28" fill="none" stroke="#ffe89a" strokeWidth={3} />
        <path d="M16 82L8 34L30 52L50 20L70 52L92 34L84 82Z" fill="none" />
        {/* the band */}
        <path d="M15 72H85L83 86Q83 88 81 88H19Q17 88 17 86Z" fill="#8d6418" />
        <path d="M24 80H24.1M37 80H37.1M63 80H63.1M76 80H76.1" fill="none" stroke="#ffd978" strokeWidth={4} />
        <path d="M50 74L55 80L50 86L45 80Z" fill="#c2281d" strokeWidth={2} />
        {/* the balls on its tips */}
        <circle cx={8} cy={32} r={5} fill="#2bb3b1" />
        <circle cx={50} cy={16} r={6} fill="#c2281d" />
        <circle cx={92} cy={32} r={5} fill="#2bb3b1" />
      </g>
    </svg>
  )
}

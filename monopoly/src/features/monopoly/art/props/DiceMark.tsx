import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK } from './ink'

/** One ivory die in a 3/4 view, the five, the one and the three showing. */
export function DiceMark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK} strokeWidth={3}>
        <path d="M50 8L90 28L50 48L10 28Z" fill="#fff4d9" />
        <path d="M10 28L50 48V94L10 74Z" fill="#ecd9a8" />
        <path d="M90 28L50 48V94L90 74Z" fill="#cdb078" />
        {/* the one on top */}
        <ellipse cx={50} cy={28} rx={9} ry={5} fill="#c2281d" stroke="none" />
        {/* the left face's three, skewed to lie flat on it */}
        <g transform="matrix(1 0.5 0 1 10 28)" fill="#2a1c10" stroke="none">
          <circle cx={9} cy={10} r={4} />
          <circle cx={20} cy={23} r={4} />
          <circle cx={31} cy={36} r={4} />
        </g>
        {/* the right face's five */}
        <g transform="matrix(1 -0.5 0 1 50 48)" fill="#2a1c10" stroke="none">
          <circle cx={9} cy={10} r={3.6} />
          <circle cx={31} cy={10} r={3.6} />
          <circle cx={20} cy={23} r={3.6} />
          <circle cx={9} cy={36} r={3.6} />
          <circle cx={31} cy={36} r={3.6} />
        </g>
      </g>
    </svg>
  )
}

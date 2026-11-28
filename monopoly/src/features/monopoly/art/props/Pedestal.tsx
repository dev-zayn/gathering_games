import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK } from './ink'

/**
 * A round board-game pedestal in a token's colour, its top face lit, seen a little from above.
 * `viewBox="0 0 160 44"`: the top face's middle is at y=18, where a token's feet stand.
 */
export function Pedestal({ color, className, style }: { color: string; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 160 44" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK} strokeWidth={3}>
        <path d="M6 18V27A74 15 0 0 0 154 27V18Z" fill={color} />
        <path d="M6 18V27A74 15 0 0 0 154 27V18Z" fill="#2a1c10" opacity={0.38} stroke="none" />
        <ellipse cx={80} cy={18} rx={74} ry={15} fill={color} />
        <ellipse cx={80} cy={15} rx={54} ry={8} fill="#fff4d9" opacity={0.22} stroke="none" />
        <path d="M30 12Q44 7 62 6" fill="none" stroke="#fff4d9" strokeOpacity={0.6} />
      </g>
    </svg>
  )
}

import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, str } from './ink'

const LONG = [0, 45, 90, 135, 180, 225, 270, 315] as const
const SHORT = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5] as const

/** A burst of rays and sparks that pops once on mount, then is gone. */
export function Firework({ color, className, style }: { color: string; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art art-once', className)} style={style} aria-hidden>
      <g {...INK} className="pr-firework">
        {LONG.map((a) => (
          <g key={a} transform={str`rotate(${a} 50 50)`}>
            <path d="M50 34L46 14Q50 5 54 14Z" fill={color} />
            <path d="M50 15H50.1" fill="none" stroke="#fff4d9" strokeWidth={3} />
          </g>
        ))}
        {SHORT.map((a) => (
          <g key={a} transform={str`rotate(${a} 50 50)`}>
            <path d="M50 37L47.5 27Q50 22 52.5 27Z" fill="#ffd978" strokeWidth={2} />
            <circle cx={50} cy={15} r={3.4} fill={color} strokeWidth={2} />
          </g>
        ))}
        <circle cx={50} cy={50} r={6} fill="#fff4d9" />
      </g>
    </svg>
  )
}

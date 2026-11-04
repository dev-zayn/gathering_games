import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

/** Two hands, a deal. */
export function Handshake({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 120 80" className={cn('art', className)} style={style} aria-hidden>
      <g stroke="#2a1c10" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M2 24 L26 18 L36 50 L8 62 Z" fill="#1b3278" />
        <path d="M118 24 L94 18 L84 50 L112 62 Z" fill="#c2281d" />
        <path d="M28 22 Q44 16 56 22 L78 24 Q90 24 92 30 L86 48 Q82 52 76 50 L70 60 Q64 66 56 62 L46 58 Q38 54 34 48 Z" fill="#e5b98a" />
        <path d="M56 22 Q68 16 92 22 L88 46 L70 34 Q62 40 54 38 Q46 36 50 30 Z" fill="#f3cda3" />
        <path d="M70 34 L78 50 M62 40 L70 58 M54 44 L60 60" fill="none" />
      </g>
    </svg>
  )
}

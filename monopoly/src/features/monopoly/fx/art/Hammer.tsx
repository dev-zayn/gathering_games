import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

/** A builder's claw hammer. */
export function Hammer({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g stroke="#2a1c10" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M46 38 L58 34 L78 88 Q74 94 67 92 Z" fill="#c8813f" />
        <path d="M53 38 L60 36 L78 86 L72 88 Z" fill="#a4632b" stroke="none" />
        <path d="M16 34 Q14 24 22 20 L56 10 Q66 8 72 18 L74 26 Q76 30 70 30 L62 32 L40 40 L26 44 Q20 44 18 40 Z" fill="#8fa3c8" />
        <path d="M26 36 L60 24 L70 26 L62 32 L40 40 L26 44 Q20 44 18 40 Z" fill="#6078a5" stroke="none" />
      </g>
    </svg>
  )
}

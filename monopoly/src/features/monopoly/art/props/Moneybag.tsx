import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK } from './ink'

const SACK = 'M44 32C30 38 14 54 14 72C14 88 30 94 50 94C70 94 86 88 86 72C86 54 70 38 56 32Z'

/** A fat tied sack with the coin mark on its belly. */
export function Moneybag({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        {/* the gathered neck */}
        <path d="M34 8C39 13 44 9 50 12C56 9 61 13 66 8C69 16 63 26 58 32H42C37 26 31 16 34 8Z" fill="#d4ae6c" />
        <path d="M44 15L46 28M56 15L54 28" fill="none" stroke="#8a6a36" strokeWidth={2.2} />
        {/* the sack */}
        <path d={SACK} fill="#c99a55" />
        <path d="M72 46C82 54 86 64 86 72C86 88 70 94 50 94C42 94 35 93 29 91C50 92 76 84 72 46Z" fill="#9a7238" stroke="none" />
        <path d="M34 44C26 50 21 60 21 70" fill="none" stroke="#ecd096" strokeWidth={3.5} />
        <path d={SACK} fill="none" />
        {/* the rope and its knot */}
        <path d="M38 30H62" fill="none" strokeWidth={8} />
        <path d="M38 30H62" fill="none" stroke="#e3b23c" strokeWidth={3.5} />
        <path d="M60 30C68 32 70 38 68 44" fill="none" strokeWidth={6.5} />
        <path d="M60 30C68 32 70 38 68 44" fill="none" stroke="#e3b23c" strokeWidth={2.6} />
        <circle cx={59} cy={30} r={4} fill="#ffd978" strokeWidth={2} />
        {/* the coin mark */}
        <circle cx={50} cy={68} r={17} fill="#e3b23c" />
        <circle cx={50} cy={68} r={12} fill="#f5cf5e" strokeWidth={2} />
        <path d="M49 67L48 77H52L51 67Z" fill="#8d6418" stroke="#8d6418" strokeWidth={1} />
        <path d="M50 67C47 61 42 61 40 64M50 67C53 61 58 61 60 64M50 67C47 64 43 66 42 70M50 67C53 64 57 66 58 70" fill="none" stroke="#8d6418" strokeWidth={2.6} />
      </g>
    </svg>
  )
}

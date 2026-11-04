import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK } from './ink'

/** A small four-point star. */
export function Spark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK} strokeWidth={4} className="pr-spark">
        <path d="M50 6C54 34 66 46 94 50C66 54 54 66 50 94C46 66 34 54 6 50C34 46 46 34 50 6Z" fill="#ffd978" />
        <path d="M50 30C51 42 58 49 70 50C58 51 51 58 50 70C49 58 42 51 30 50C42 49 49 42 50 30Z" fill="#fff4d9" stroke="none" />
      </g>
    </svg>
  )
}

import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, P } from './ink'

/** A block off the ice seller's cart: what a wrong tap lands you under. */
export function IceBlock({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d="M18 34L50 18L84 32L84 72L52 88L18 74Z" fill={P.ink} transform="translate(0 3)" />
        <path d="M18 34L50 18L84 32L52 48Z" fill={P.white} />
        <path d="M18 34L52 48L52 88L18 74Z" fill={P.ice} />
        <path d="M52 48L84 32L84 72L52 88Z" fill={P.sky} />
      </g>
      <path d="M26 46L26 62M34 52L34 70M62 56L74 50M60 66L70 61" stroke={P.white} strokeWidth={3} strokeLinecap="round" strokeOpacity={0.9} />
      <path d="M40 27L56 24" stroke={P.skyLit} strokeWidth={3} strokeLinecap="round" />
    </svg>
  )
}

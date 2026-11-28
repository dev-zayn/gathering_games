import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, P } from './ink'

/** A tray not turned up yet: a cream cloth thrown over it, teal stitching, a knot in the middle. */
export function TrayCloth({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d="M50 4Q78 6 92 30Q100 52 90 74Q76 96 50 96Q22 96 10 74Q0 50 10 28Q24 4 50 4Z" fill={P.ink} transform="translate(0 3)" />
        <path d="M50 4Q78 6 92 30Q100 52 90 74Q76 96 50 96Q22 96 10 74Q0 50 10 28Q24 4 50 4Z" fill={P.cream} />
        <path d="M50 12Q73 14 84 33Q90 52 83 70Q72 88 50 88Q28 88 18 70Q10 50 18 32Q28 12 50 12Z" fill="none" stroke={P.teal} strokeWidth={2.2} strokeDasharray="4 3" />
        <path d="M30 26Q40 40 50 46M70 26Q60 40 50 46M30 76Q40 60 50 54M72 74Q60 60 50 54" fill="none" stroke={P.creamDeep} strokeWidth={2.4} />
        <circle cx={50} cy={50} r={8} fill={P.sumac} />
        <path d="M44 56L38 68M56 56L62 68" stroke={P.sumac} strokeWidth={4} />
      </g>
    </svg>
  )
}

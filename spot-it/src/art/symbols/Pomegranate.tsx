import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The round fruit, its shadowed side and lit cheek, and the little crown of
// pointed sepals standing on top.
const FRUIT = 'M50 26C68 26 82 39 82 57C82 75 68 88 50 88C32 88 18 75 18 57C18 39 32 26 50 26Z'
const SHADE = 'M50 88C68 88 82 75 82 57C82 46 77 38 70 33C76 60 66 80 40 87Q45 88 50 88Z'
const LIT = 'M27 48Q31 35 44 31Q34 40 32 56Z'
const CROWN = 'M40 32L37 15L44 21L50 11L56 21L63 15L60 32Q50 36 40 32Z'

/** رمّانة: a round red pomegranate with its little crown. */
export function Pomegranate({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={FRUIT} fill={P.ink} transform="translate(0 3)" />
        <path d={FRUIT} fill={P.sumac} />
        <path d={SHADE} fill={P.sumacDeep} stroke="none" />
        <path d={LIT} fill={P.sumacLit} stroke="none" />
        <path d={FRUIT} fill="none" />
        <path d={CROWN} fill={P.sumacDeep} />
        <path d="M45 28L50 18L55 28" fill="none" stroke={P.sumac} strokeWidth={2.4} />
        <path d="M27 62Q26 48 34 40" fill="none" stroke={P.white} strokeWidth={2.6} />
      </g>
    </svg>
  )
}

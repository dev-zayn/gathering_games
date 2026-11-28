import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// Drawn lying flat, then turned on the diagonal: the eraser, the metal band,
// the faceted body, the shaved wood and the lead.
const ERASER = 'M11 41H21V59H11Q6 59 6 50Q6 41 11 41Z'
const BAND = 'M20 40H30V60H20Z'
const BODY = 'M29 41H75V59H29Z'
const WOOD = 'M74 41L94 50L74 59Z'
const LEAD = 'M86.5 46.6L94 50L86.5 53.4Z'
const PAINT = 'M74 41Q79 44 74 47Q79 50 74 53Q79 56 74 59Z'
const TURN = 'rotate(-45 50 50)'

/** قلم: a yellow pencil on the diagonal, sharpened, a pink eraser. */
export function Pencil({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK} transform={TURN}>
        <path d={WOOD} fill={P.breadLit} />
        <path d={LEAD} fill={P.nightLit} />
        <path d={BODY} fill={P.turmeric} />
        <path d="M30.5 42.5H73.5V47H30.5Z" fill={P.turmericLit} stroke="none" />
        <path d="M30.5 53H73.5V57.5H30.5Z" fill={P.turmericDeep} stroke="none" />
        <path d={BODY} fill="none" />
        <path d={PAINT} fill={P.turmeric} strokeWidth={2.4} />
        <path d={ERASER} fill={P.pink} />
        <path d="M11 44.5Q8.5 46 8.5 49" fill="none" stroke={P.pinkLit} strokeWidth={2.4} />
        <path d={BAND} fill={P.stoneLit} />
        <path d="M25 41V59" fill="none" stroke={P.stone} strokeWidth={3} />
      </g>
    </svg>
  )
}

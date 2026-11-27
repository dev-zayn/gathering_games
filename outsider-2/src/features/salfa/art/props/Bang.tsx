import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { P } from '../ink'

const GLYPH = 'M50 23V52.5M50 73.5h0.01'

/** A chunky "!" sticker: mint, ink-outlined, on a white die-cut edge with a hard
 *  ink shadow straight down. The "?"'s twin. */
export function Bang({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={GLYPH} stroke={P.ink} strokeWidth={31} transform="translate(0 4.5)" />
        <path d={GLYPH} stroke={P.ink} strokeWidth={31} />
        <path d={GLYPH} stroke={P.white} strokeWidth={25.6} />
        <path d={GLYPH} stroke={P.ink} strokeWidth={19.2} />
        <path d={GLYPH} stroke={P.mint} strokeWidth={14} />
        <path d="M47.4 26.4V38" stroke={P.mintLit} strokeWidth={3.6} />
      </g>
    </svg>
  )
}

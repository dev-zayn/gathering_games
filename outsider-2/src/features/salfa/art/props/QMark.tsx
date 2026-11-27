import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { P } from '../ink'

const GLYPH =
  'M36 38C36 27 43 22 51 22C59.5 22 65 27.5 65 35C65 42 59.5 45.5 55 48C51.5 50 50.5 52.5 50.5 56.5M50.5 73.5h0.01'
const SHINE = 'M41.6 33.4C42.6 29.4 46 27.2 50.4 27'

/** A chunky "?" sticker: pomegranate, ink-outlined, on a white die-cut edge with
 *  a hard ink shadow straight down. */
export function QMark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={GLYPH} stroke={P.ink} strokeWidth={30} transform="translate(0 4.5)" />
        <path d={GLYPH} stroke={P.ink} strokeWidth={30} />
        <path d={GLYPH} stroke={P.white} strokeWidth={24.6} />
        <path d={GLYPH} stroke={P.ink} strokeWidth={18.2} />
        <path d={GLYPH} stroke={P.pome} strokeWidth={13} />
        <path d={SHINE} stroke={P.pomeLit} strokeWidth={3.6} />
      </g>
    </svg>
  )
}

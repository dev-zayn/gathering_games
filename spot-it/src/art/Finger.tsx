import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, P } from './ink'

const HAND = 'M38 92Q30 74 31 60L30 46Q30 40 35 40Q40 40 40 46L40 56L41 18Q41 11 47 11Q53 11 53 18L53 50Q55 45 60 46Q65 47 64 53Q67 49 72 51Q76 53 75 59Q79 57 82 60Q85 64 83 72Q80 84 72 92Z'

/** A hand with its finger out: the door's picture taps the thing two trays share. */
export function Finger({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={HAND} fill={P.ink} transform="translate(0 3)" />
        <path d={HAND} fill={P.copperLit} />
        <path d="M53 50L53 58M64 53L64 60M75 59L75 64" fill="none" stroke={P.copper} strokeWidth={2.4} />
        <path d="M43 16Q47 13 51 16" fill="none" stroke={P.white} strokeWidth={2.4} />
        <path d="M36 92H74" fill="none" />
      </g>
    </svg>
  )
}

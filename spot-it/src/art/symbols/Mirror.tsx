import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The round frame and its glass, the neck, and the handle with its knob end.
const HANDLE = 'M44.5 62H55.5L54.5 82Q58 84 56.5 88.5Q55 91 50 91Q45 91 43.5 88.5Q42 84 45.5 82Z'
const NECK = 'M41 60H59L56 67H44Z'
const SHADE = 'M64.6 49.2A19 19 0 0 1 33.5 46.5A24 24 0 0 0 64.6 49.2Z'

/** مراية: a round hand mirror, a copper frame round light-blue glass. */
export function Mirror({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={HANDLE} fill={P.copper} />
        <path d="M52.5 66L51.8 82" fill="none" stroke={P.copperDeep} strokeWidth={2.6} />
        <path d={NECK} fill={P.copperDeep} />
        <circle cx={50} cy={37} r={27} fill={P.copper} />
        <path d="M27 30Q31 17 44 12" fill="none" stroke={P.copperLit} strokeWidth={3.2} />
        <path d="M75 44Q71 57 58 62" fill="none" stroke={P.copperDeep} strokeWidth={3.2} />
        <circle cx={50} cy={37} r={19} fill={P.skyLit} />
        <path d={SHADE} fill={P.sky} stroke="none" />
        <path d="M38 40L50 26M42 47L57 30" fill="none" stroke={P.white} strokeWidth={3.4} />
        <circle cx={50} cy={37} r={19} fill="none" />
      </g>
    </svg>
  )
}

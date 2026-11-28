import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The marsh boat in profile, its ends swept up; the far wall shows over the near.
const HULL = 'M4 28C10 48 16 55 30 56H70C84 55 90 48 96 28C95 56 87 70 70 71H30C13 70 5 56 4 28Z'
const INSIDE = 'M4 28C12 44 18 49 30 50H70C82 49 88 44 96 28C90 48 84 55 70 56H30C16 55 10 48 4 28Z'
const POLE = 'M80 6L34 90'

/** بلم: a marsh boat (مشحوف), long and low with pointed ends, a punting pole. */
export function Boat({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={HULL} fill={P.ink} transform="translate(0 3)" />
        <path d={POLE} fill="none" strokeWidth={10} />
        <path d={POLE} fill="none" stroke={P.juteDeep} strokeWidth={4.6} />
        <path d={INSIDE} fill={P.woodDeep} />
        <path d="M28 50V56M50 50V56M72 50V56" fill="none" strokeWidth={2.4} />
        <path d={HULL} fill={P.wood} />
        <path d="M12 50Q18 62 30 63H70Q82 62 88 50" fill="none" stroke={P.woodLit} strokeWidth={3} />
        <path d={HULL} fill="none" />
      </g>
    </svg>
  )
}

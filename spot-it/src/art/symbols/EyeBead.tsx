import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The bead's rings from the outside in, its shaded side, and the wire loop on top.
const SHADE = 'M78 66A33 33 0 0 1 24 76A30 30 0 0 0 78 66Z'

/** خرزة: the blue eye bead against the evil eye, a little loop on top. */
export function EyeBead({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <circle cx={50} cy={15} r={5.5} fill="none" strokeWidth={9} />
        <circle cx={50} cy={15} r={5.5} fill="none" stroke={P.stoneLit} strokeWidth={3.4} />
        <circle cx={50} cy={55} r={33} fill={P.indigo} />
        <path d={SHADE} fill={P.indigoDeep} stroke="none" />
        <path d="M24 44Q28 32 39 27" fill="none" stroke={P.indigoLit} strokeWidth={3.4} />
        <circle cx={50} cy={55} r={22} fill={P.white} />
        <circle cx={50} cy={55} r={14} fill={P.sky} />
        <circle cx={50} cy={55} r={7} fill={P.ink} />
        <circle cx={46.5} cy={51.5} r={2.6} fill={P.white} stroke="none" />
      </g>
    </svg>
  )
}

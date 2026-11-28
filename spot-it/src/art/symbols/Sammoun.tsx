import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The loaf seen from above and a little in front: a diamond pinched to a point
// at each end, its baked underside showing below, the puffed lit middle, and
// the long slit along its back opening onto the pale crumb.
const LOAF = 'M8 54Q26 36 50 30Q74 36 92 54Q74 72 50 76Q26 72 8 54Z'
const UNDER = 'M8 54Q28 62 50 64Q72 62 92 54Q74 72 50 76Q26 72 8 54Z'
const LIT = 'M24 46Q36 38 50 36Q62 38 72 44Q50 40 24 46Z'
const SLIT = 'M22 52Q50 42 78 52'

/** صمونة: Iraqi diamond bread, wide and pointed, a slit along its top. */
export function Sammoun({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={LOAF} fill={P.ink} transform="translate(0 3)" />
        <path d={LOAF} fill={P.bread} />
        <path d={UNDER} fill={P.breadDeep} stroke="none" />
        <path d={LIT} fill={P.breadLit} stroke="none" />
        <path d={LOAF} fill="none" />
        <path d={SLIT} fill="none" strokeWidth={7.5} />
        <path d={SLIT} fill="none" stroke={P.cream} strokeWidth={2.6} />
      </g>
    </svg>
  )
}

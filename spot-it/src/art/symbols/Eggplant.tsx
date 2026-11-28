import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The long body bending from its neck (top left) to the fat end (bottom
// right), the gloss along it, then the green cap and stem over the neck.
const BODY = 'M20 30C20 50 28 62 38 72C48 84 70 92 82 80C92 70 86 56 74 50C60 44 46 36 40 22Z'
const LIT = 'M23 34C24 50 31 61 40 70C50 80 64 84 74 80C60 80 46 70 38 58C32 50 28 42 26 30Z'
const GLOSS = 'M27 38Q30 54 42 64'
const CAP = 'M14 24Q22 16 34 16Q44 16 44 24L40 32L36 27L32 40L28 29L22 36L22 28Z'
const STEM = 'M30 18Q26 10 18 8'

/** باذنجانة: a long glossy purple eggplant with its green cap. */
export function Eggplant({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={BODY} fill={P.ink} transform="translate(0 3)" />
        <path d={BODY} fill={P.plumDeep} />
        <path d={LIT} fill={P.plum} stroke="none" />
        <path d={GLOSS} fill="none" stroke={P.plumLit} strokeWidth={6} />
        <path d={GLOSS} fill="none" stroke={P.white} strokeWidth={2.4} />
        <path d={BODY} fill="none" />
        <path d={STEM} fill="none" strokeWidth={10} />
        <path d={STEM} fill="none" stroke={P.leafDeep} strokeWidth={4.5} />
        <path d={CAP} fill={P.leaf} />
        <path d="M20 22Q28 19 38 20" fill="none" stroke={P.leafLit} strokeWidth={2.4} />
      </g>
    </svg>
  )
}

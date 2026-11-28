import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// Seen from above and in front: the legs and head, the shell's rim and dome.
const LEGS = 'M30 34Q20 22 14 30Q14 38 26 42ZM74 34Q84 22 90 30Q90 38 78 42ZM28 64Q16 72 20 80Q28 82 36 70ZM76 64Q88 72 84 80Q76 82 68 70Z'
const HEAD = 'M24 50Q16 44 10 48Q6 54 10 60Q16 64 24 58Z'
const RIM = 'M20 52Q22 74 52 76Q82 74 84 52Q80 64 52 66Q24 64 20 52Z'
const DOME = 'M20 52Q18 24 52 22Q86 24 84 52Q80 64 52 66Q24 64 20 52Z'
const PLATE = 'M44 32H60L66 44L60 54H44L38 44Z'
const SEAMS = 'M44 32L38 23M60 32L66 23M66 44H83M60 54L66 65M44 54L38 65M38 44H21'

/** رگّة: a turtle from above, a green shell of hexagon plates, four stubby legs. */
export function Turtle({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={LEGS} fill={P.pistachioLit} />
        <path d="M84 52L92 56L84 58Z" fill={P.pistachioLit} />
        <path d={HEAD} fill={P.pistachioLit} />
        <circle cx={12} cy={52} r={1.8} fill={P.ink} stroke="none" />
        <path d={RIM} fill={P.pistachioDeep} />
        <path d={DOME} fill={P.pistachio} />
        <path d={SEAMS} fill="none" stroke={P.pistachioDeep} strokeWidth={2.6} />
        <path d={PLATE} fill={P.pistachioLit} stroke={P.pistachioDeep} strokeWidth={2.6} />
        <path d={DOME} fill="none" />
      </g>
    </svg>
  )
}

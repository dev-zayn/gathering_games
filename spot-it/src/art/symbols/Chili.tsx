import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The long pod curving from its shoulder (top right) down to a pointed tip
// (bottom left), its shadowed belly, a shine, then the cap and the bent stem.
const POD = 'M58 24C56 50 46 72 18 84Q14 86 18 88C56 86 78 58 78 28Q70 18 58 24Z'
const SHADE = 'M78 28C78 58 56 86 18 88Q46 78 62 58Q72 44 72 26Z'
const SHINE = 'M62 32Q60 54 44 70'
const CAP = 'M55 26Q60 17 70 18Q79 19 81 28Q75 32 68 29Q61 32 55 26Z'
const STEM = 'M68 20Q70 11 80 8'

/** فلفلة: one long curved green chili with its stem. */
export function Chili({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={POD} fill={P.ink} transform="translate(0 3)" />
        <path d={POD} fill={P.pistachio} />
        <path d={SHADE} fill={P.pistachioDeep} stroke="none" />
        <path d={SHINE} fill="none" stroke={P.pistachioLit} strokeWidth={5} />
        <path d={SHINE} fill="none" stroke={P.white} strokeWidth={2.2} />
        <path d={POD} fill="none" />
        <path d={STEM} fill="none" strokeWidth={10} />
        <path d={STEM} fill="none" stroke={P.leafDeep} strokeWidth={4.5} />
        <path d={CAP} fill={P.leaf} />
      </g>
    </svg>
  )
}

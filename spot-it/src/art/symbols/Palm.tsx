import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The trunk, leaning a little, its criss-cross bark, and the crown's fronds.
const TRUNK = 'M45 40Q47 64 40 86Q40 89 44 89H58Q62 89 61 86Q56 64 56 40Z'
const BARK = 'M45.6 46L56 53M56 46L45.6 53M45.8 57L56.6 65M56.4 57L45.5 65M44.8 69L58 78M57.6 69L44 78'
const BACK_L = 'M50 36C42 20 28 14 14 18C28 22 38 30 46 42Z'
const BACK_R = 'M50 36C58 20 72 14 86 18C72 22 62 30 54 42Z'
const FRONT_L = 'M50 36C38 22 20 24 8 44C22 36 36 38 48 44Z'
const FRONT_R = 'M50 36C62 22 80 24 92 44C78 36 64 38 52 44Z'
const TOP = 'M50 40C44 28 46 16 54 8C57 20 57 30 53 40Z'
const RIBS = 'M47 40C38 30 26 30 14 40M53 40C62 30 74 30 86 40M51 38C50 28 51 20 53 12'
const DATES = 'M55 44Q66 42 67 51Q67 59 61 60Q55 60 54 54Q52 48 55 44Z'

/** نخلة: a date palm, its fronds over a criss-cross trunk, a bunch of dates. */
export function Palm({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={TRUNK} fill={P.ink} transform="translate(0 3)" />
        <path d={TRUNK} fill={P.wood} />
        <path d={BARK} fill="none" stroke={P.woodDeep} strokeWidth={2.4} />
        <path d="M48 44Q49 64 44 84" fill="none" stroke={P.woodLit} strokeWidth={2.4} />
        <path d={TRUNK} fill="none" />
        <path d={BACK_L} fill={P.leafDeep} />
        <path d={BACK_R} fill={P.leafDeep} />
        <path d={FRONT_L} fill={P.leaf} />
        <path d={FRONT_R} fill={P.leaf} />
        <path d={TOP} fill={P.leafLit} />
        <path d={RIBS} fill="none" stroke={P.leafDeep} strokeWidth={2.2} />
        <path d={DATES} fill={P.orange} />
        <path d="M58 48h0M63 50h0M59 55h0" stroke={P.orangeLit} strokeWidth={3.2} />
      </g>
    </svg>
  )
}

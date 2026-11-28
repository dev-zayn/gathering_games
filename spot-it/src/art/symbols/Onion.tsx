import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The bulb (round below, drawn to a neck on top), its shadowed side and lit
// cheek, the papery stripes, the root tuft and the green sprout.
const BULB = 'M50 22C53 30 60 34 70 40C84 48 86 70 74 80C64 88 36 88 26 80C14 70 16 48 30 40C40 34 47 30 50 22Z'
const SHADE = 'M74 80C86 70 84 48 70 40Q80 60 68 78Q60 86 44 86Q62 88 74 80Z'
const LIT = 'M27 58Q29 46 40 40Q34 50 34 64Z'
const STRIPES = 'M49 30Q30 52 40 84M51 30Q70 52 60 84M50 30V86'
const ROOTS = 'M44 86L40 92M50 87V94M56 86L60 92'
const SPROUT = 'M50 24Q46 14 38 8M50 24Q56 14 62 10'

/** بصلة: a golden-copper onion with its stripes, root tuft and sprout. */
export function Onion({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={ROOTS} fill="none" strokeWidth={6} />
        <path d={ROOTS} fill="none" stroke={P.creamDeep} strokeWidth={2.2} />
        <path d={SPROUT} fill="none" strokeWidth={9} />
        <path d={SPROUT} fill="none" stroke={P.leaf} strokeWidth={4} />
        <path d={BULB} fill={P.copper} />
        <path d={SHADE} fill={P.copperDeep} stroke="none" />
        <path d={LIT} fill={P.orangeLit} stroke="none" />
        <path d={STRIPES} fill="none" stroke={P.copperDeep} strokeWidth={2.2} />
        <path d={BULB} fill="none" />
        <path d="M28 66Q27 54 33 46" fill="none" stroke={P.white} strokeWidth={2.6} />
      </g>
    </svg>
  )
}

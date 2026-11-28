import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The round glass narrowing to its neck, the screw base and its dark tip.
const GLASS = 'M50 12C67 12 78 24 78 39C78 51 70 57 65 63L63 69H37L35 63C30 57 22 51 22 39C22 24 33 12 50 12Z'
const LIT = 'M50 16C63 16 73 25 73 38C73 41 72 43 70 45C66 34 58 27 46 26C38 25.5 31 28 27 32C30 22 39 16 50 16Z'
const SHADE = 'M78 39C78 51 70 57 65 63L63 69H57.5L59.5 63C65 57 72.5 50 74 40Z'
const BASE = 'M37 68H63V82Q63 84 61 84H39Q37 84 37 82Z'
const TIP = 'M43 84H57Q56 91 50 91Q44 91 43 84Z'
const GLOW = 'M14 17L20.5 23M86 17L79.5 23'

/** گلوب: a round yellow light bulb on its grey screw base, glowing. */
export function Bulb({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={GLOW} fill="none" strokeWidth={3.6} />
        <path d={GLASS} fill={P.turmeric} />
        <path d={LIT} fill={P.turmericLit} stroke="none" />
        <path d={SHADE} fill={P.turmericDeep} stroke="none" />
        <path d="M44 66V56Q44 50 50 50Q56 50 56 56V66" fill="none" stroke={P.orangeDeep} strokeWidth={2.6} />
        <path d={GLASS} fill="none" />
        <path d="M31 36Q33 25 43 21" fill="none" stroke={P.white} strokeWidth={3} />
        <path d={BASE} fill={P.stone} />
        <path d="M37 73.5H63M37 78.5H63" fill="none" stroke={P.stoneDeep} strokeWidth={2.6} />
        <path d="M41 71H47" fill="none" stroke={P.stoneLit} strokeWidth={2.2} />
        <path d={BASE} fill="none" />
        <path d={TIP} fill={P.nightLit} />
      </g>
    </svg>
  )
}

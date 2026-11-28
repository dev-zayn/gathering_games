import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// Facing left: three sickle feathers of the tail, the body, the comb and wattle.
const TAIL_A = 'M62 50C60 28 72 12 88 14C80 22 74 34 74 50Z'
const TAIL_B = 'M66 54C72 34 84 28 92 36C84 40 78 48 76 60Z'
const TAIL_C = 'M64 60C74 52 86 54 90 66C82 64 76 68 70 72Z'
const BODY = 'M30 24Q30 14 38 14Q46 14 46 24Q46 34 50 40Q60 44 70 44Q72 62 60 72Q50 78 40 74Q26 68 26 52Q26 40 32 34Q30 30 30 24Z'
const WING = 'M40 56Q52 44 68 50Q66 64 54 67Q44 67 40 56Z'
const COMB = 'M30 18Q27 10 33 11Q34 5 39 8Q43 3 46 10Q50 14 45 18Z'
const WATTLE = 'M28 30Q25 38 30 40Q34 40 33 32Z'
const LEGS = 'M44 72L42 86M54 72L56 86M35 87H48M50 87H63'

/** ديچ: a rooster in profile, red comb and wattle, a dark green tail. */
export function Rooster({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={LEGS} fill="none" strokeWidth={8} transform="translate(0 3)" />
        <path d={LEGS} fill="none" strokeWidth={8} />
        <path d={LEGS} fill="none" stroke={P.turmeric} strokeWidth={3.4} />
        <path d={TAIL_A} fill={P.leafDeep} />
        <path d={TAIL_B} fill={P.leaf} />
        <path d={TAIL_C} fill={P.leafDeep} />
        <path d={COMB} fill={P.sumac} />
        <path d="M30 24L20 27L30 30Z" fill={P.turmeric} />
        <path d={BODY} fill={P.orange} />
        <path d="M34 36Q30 48 36 58" fill="none" stroke={P.orangeLit} strokeWidth={4} />
        <path d={WING} fill={P.orangeDeep} />
        <path d={WATTLE} fill={P.sumac} />
        <circle cx={37} cy={22} r={2.2} fill={P.ink} stroke="none" />
      </g>
    </svg>
  )
}

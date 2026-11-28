import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// Facing right: the body from tail to beak in one outline, the barred wing.
const BODY = 'M12 44L36 50Q43 41 54 40Q60 32 64 24Q68 16 76 18Q84 20 84 30Q84 36 79 42Q83 50 79 62Q72 76 52 76Q41 76 35 70L15 71Q9 58 12 44Z'
const WING = 'M31 58Q38 44 58 46Q67 50 64 60Q56 70 40 68Q31 66 31 58Z'
const BARS = 'M44 50Q48 58 45 67M52 48Q56 57 53 67'
const FEET = 'M50 75L48 85M59 75L61 85M43 86H51M56 86H65'

/** حمامة: a white pigeon of the Baghdad roofs, sky-blue wings, pink feet. */
export function Pigeon({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={FEET} fill="none" strokeWidth={7.5} transform="translate(0 3)" />
        <path d={FEET} fill="none" strokeWidth={7.5} />
        <path d={FEET} fill="none" stroke={P.pink} strokeWidth={3.2} />
        <path d="M84 27L92 31L84 34Z" fill={P.stoneDeep} />
        <path d={BODY} fill={P.white} />
        <path d="M12 44Q9 58 15 71L20 70.6Q16 58 18 45.5Z" fill={P.skyDeep} stroke="none" />
        <path d={BODY} fill="none" />
        <path d="M34 66Q48 74 66 70" fill="none" stroke={P.ice} strokeWidth={4} />
        <path d={WING} fill={P.sky} />
        <path d={BARS} fill="none" stroke={P.skyDeep} strokeWidth={3} />
        <circle cx={76} cy={27} r={2.4} fill={P.ink} stroke="none" />
      </g>
    </svg>
  )
}

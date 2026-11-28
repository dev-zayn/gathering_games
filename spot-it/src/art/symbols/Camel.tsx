import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// Facing left: the head and neck, the one hump, the rump; the legs apart.
const BODY = 'M8 24Q10 16 20 16L26 17Q30 20 31 28Q33 38 42 38Q46 18 58 18Q70 18 72 36Q84 38 84 52Q84 64 74 64H40Q32 64 30 54Q28 44 22 34Q20 30 16 30L10 30Q6 28 8 24Z'
const FAR_LEGS = 'M43 62L44 74L42 85M77 62L78 74L76 85'
const NEAR_LEGS = 'M35 62L34 74L35 85M69 62L68 74L69 85'

/** جمل: a dromedary in profile, one hump and a long neck, sand-tan. */
export function Camel({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={FAR_LEGS} fill="none" strokeWidth={10} transform="translate(0 3)" />
        <path d={NEAR_LEGS} fill="none" strokeWidth={10} transform="translate(0 3)" />
        <path d={FAR_LEGS} fill="none" strokeWidth={10} />
        <path d={FAR_LEGS} fill="none" stroke={P.juteDark} strokeWidth={4.4} />
        <path d="M84 46Q90 54 86 64" fill="none" strokeWidth={4} />
        <path d={BODY} fill={P.juteDeep} />
        <path d="M47 30Q52 22 60 22Q66 22 68 30" fill="none" stroke={P.jute} strokeWidth={4} />
        <path d="M44 60H70" fill="none" stroke={P.juteDark} strokeWidth={3} />
        <path d={NEAR_LEGS} fill="none" strokeWidth={10} />
        <path d={NEAR_LEGS} fill="none" stroke={P.juteDeep} strokeWidth={4.4} />
        <path d={BODY} fill="none" />
        <path d="M24 17L25 12" strokeWidth={3.4} />
        <circle cx={19} cy={22} r={2} fill={P.ink} stroke="none" />
      </g>
    </svg>
  )
}

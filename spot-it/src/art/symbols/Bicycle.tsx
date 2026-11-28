import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// Rear wheel left, front right; the frame's tubes, the saddle and the bars.
const WHEELS = 'M10 66A17 17 0 1 0 44 66A17 17 0 1 0 10 66ZM56 66A17 17 0 1 0 90 66A17 17 0 1 0 56 66Z'
const SPOKES = 'M27 52V80M13 66H41M73 52V80M59 66H87'
const FRAME = 'M27 66L49 68L41 34M27 66L43 40L68 37L49 68M68 37L73 66'
const BARS = 'M66 33L68 24Q69 20 75 21'
const SADDLE = 'M32 31Q32 27 39 27H48Q51 27 50 31Q46 35 39 34Z'

/** بايسكل: a bicycle in profile, an indigo frame on two big wheels. */
export function Bicycle({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={WHEELS} fill="none" strokeWidth={9} transform="translate(0 3)" />
        <path d={SPOKES} fill="none" stroke={P.stone} strokeWidth={2} />
        <path d={WHEELS} fill="none" strokeWidth={9} />
        <path d={WHEELS} fill="none" stroke={P.night} strokeWidth={3.4} />
        <path d={FRAME} fill="none" strokeWidth={10} />
        <path d={BARS} fill="none" strokeWidth={7.5} />
        <path d={FRAME} fill="none" stroke={P.indigo} strokeWidth={5.2} />
        <path d="M44 39L67 36.6" fill="none" stroke={P.indigoLit} strokeWidth={2} />
        <path d={BARS} fill="none" stroke={P.stoneLit} strokeWidth={3} />
        <path d={SADDLE} fill={P.night} />
        <circle cx={49} cy={68} r={5.5} fill={P.stoneLit} />
        <circle cx={27} cy={66} r={3.4} fill={P.stoneLit} />
        <circle cx={73} cy={66} r={3.4} fill={P.stoneLit} />
      </g>
    </svg>
  )
}

import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// A right-foot sole from above (broad at the toes, pinched at the arch, round
// at the heel), the foot's pressed print, and the V strap from the toe post.
const SOLE = 'M47 10C61 9 70 18 69 31C68 42 62 48 62 58C62 70 67 90 50 90C35 90 37 76 37 64C37 52 29 44 29 31C29 19 36 11 47 10Z'
const BED = 'M47 15C58 14.5 64 21 63.5 31C63 41 57 48 57 58C57 70 60 85 50 85C41 85 42 75 42 64C42 52 34.5 44 34.5 31C34.5 22 39 15.5 47 15Z'
const STRAP = 'M33.5 57Q37 38 47 30Q57 37 65 52'

/** نعال: a blue flip-flop (أبو الإصبع) from above, its dark strap. */
export function Slipper({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={SOLE} fill={P.skyDeep} />
        <path d={BED} fill={P.sky} stroke="none" />
        <path d="M40 22Q43 17.5 48 17.5" fill="none" stroke={P.skyLit} strokeWidth={3} />
        <path d={STRAP} fill="none" strokeWidth={11} />
        <path d={STRAP} fill="none" stroke={P.indigo} strokeWidth={5} />
        <path d="M38 50Q41 39 46 34" fill="none" stroke={P.indigoLit} strokeWidth={2} />
        <circle cx={47} cy={30} r={4.5} fill={P.indigoDeep} />
      </g>
    </svg>
  )
}

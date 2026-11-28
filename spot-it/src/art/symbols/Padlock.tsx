import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The shackle's arch, the body and the keyhole.
const SHACKLE = 'M35 48V33Q35 17 50 17Q65 17 65 33V48'
const BODY = 'M28 42H72Q80 42 80 50V80Q80 88 72 88H28Q20 88 20 80V50Q20 42 28 42Z'
const HOLE = 'M50 56a5.5 5.5 0 0 1 3 10.2L55 76H45L47 66.2A5.5 5.5 0 0 1 50 56Z'

/** قفل: a chunky red padlock with a silver shackle and a keyhole. */
export function Padlock({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={SHACKLE} fill="none" strokeWidth={15} />
        <path d={SHACKLE} fill="none" stroke={P.stoneLit} strokeWidth={9} />
        <path d="M37.5 46V33Q37.5 20.5 48 19.6" fill="none" stroke={P.white} strokeWidth={2.6} />
        <path d="M62.5 46V34" fill="none" stroke={P.stone} strokeWidth={3} />
        <path d={BODY} fill={P.sumac} />
        <path d="M21.5 74H78.5V80Q78.5 86.5 72 86.5H28Q21.5 86.5 21.5 80Z" fill={P.sumacDeep} stroke="none" />
        <path d="M28 49H66" fill="none" stroke={P.sumacLit} strokeWidth={3} />
        <path d={BODY} fill="none" />
        <path d={HOLE} fill={P.ink} />
      </g>
    </svg>
  )
}

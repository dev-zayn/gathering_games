import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P, str } from '../ink'

// The back from x 13 to 87, then six chunky round-ended teeth, traced from the
// right-hand tooth to the left in one outline.
const TOOTH = 8
const GAP = 5.2
const ROOT = 44
const END = 80
const TEETH = [5, 4, 3, 2, 1, 0]
  .map((i) => {
    const l = 13 + i * (TOOTH + GAP)
    const r = l + TOOTH
    const tip = str`V${END - 4}Q${r} ${END} ${r - TOOTH / 2} ${END}Q${l} ${END} ${l} ${END - 4}`
    return i > 0 ? str`${tip}V${ROOT}H${Math.round((l - GAP) * 10) / 10}` : tip
  })
  .join('')
const COMB = str`M13 28Q13 20 21 20H79Q87 20 87 28${TEETH}Z`

/** مشط: a pink comb with chunky teeth. */
export function Comb({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={COMB} fill={P.pink} />
        <path d="M14.5 38H85.5V44H14.5Z" fill={P.pinkDeep} stroke="none" />
        <path d="M21 26.5H79" fill="none" stroke={P.pinkLit} strokeWidth={3.2} />
        <path d={COMB} fill="none" />
      </g>
    </svg>
  )
}

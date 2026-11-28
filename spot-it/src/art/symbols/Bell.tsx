import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The turned wooden handle, the brass collar, the flared bell; its clapper below.
const HANDLE = 'M45 36V22Q41 17 43 11Q45 5 50 5Q55 5 57 11Q59 17 55 22V36Z'
const COLLAR = 'M40 33H60Q63 33 63 36V40H37V36Q37 33 40 33Z'
const BELL = 'M38 40Q34 40 33 52Q31 68 20 76Q15 80 18 83Q50 92 82 83Q85 80 80 76Q69 68 67 52Q66 40 62 40Z'
const LIP = 'M19 78Q50 87 81 78'

/** جرس: a brass hand bell on a wooden handle, the clapper showing under it. */
export function Bell({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <circle cx={50} cy={89} r={6} fill={P.brassDeep} />
        <path d={HANDLE} fill={P.wood} />
        <path d="M48 10Q46 14 48 20" fill="none" stroke={P.woodLit} strokeWidth={2.6} />
        <path d={BELL} fill={P.brass} />
        <path d={LIP} fill="none" stroke={P.brassDeep} strokeWidth={3} />
        <path d="M41 46Q40 64 29 75" fill="none" stroke={P.brassLit} strokeWidth={5} />
        <path d={COLLAR} fill={P.brassDeep} />
      </g>
    </svg>
  )
}

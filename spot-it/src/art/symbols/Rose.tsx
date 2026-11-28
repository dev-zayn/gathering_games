import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The bloom (its back petals, the furled bud, the two front petals) on a stem.
const STEM = 'M50 58Q54 74 48 90'
const LEAF_L = 'M51 72Q40 60 26 66Q34 82 51 72Z'
const LEAF_R = 'M50 81Q62 68 75 72Q67 88 50 81Z'
const BLOOM = 'M27 26Q29 13 42 14Q50 7 58 14Q71 13 73 26Q81 34 77 45Q72 62 50 63Q28 62 23 45Q19 34 27 26Z'
const BUD = 'M34 32Q34 18 50 18Q66 18 66 32Q62 44 50 44Q38 44 34 32Z'
const SWIRL = 'M40 32Q42 40 52 38Q60 36 58 28Q54 22 46 26Q44 30 50 31'
const PETAL_L = 'M23 40Q27 60 50 63Q41 52 45 40Q34 46 23 40Z'
const PETAL_R = 'M77 40Q73 60 50 63Q59 52 55 40Q66 46 77 40Z'

/** وردة: a red rose in bloom, a short stem and two leaves. */
export function Rose({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={STEM} fill="none" strokeWidth={8} />
        <path d={STEM} fill="none" stroke={P.leafDeep} strokeWidth={3.4} />
        <path d={LEAF_L} fill={P.leaf} />
        <path d={LEAF_R} fill={P.leaf} />
        <path d="M49 72Q40 68 32 68M51 80Q60 75 68 74" fill="none" stroke={P.leafDeep} strokeWidth={2.2} />
        <path d={BLOOM} fill={P.sumacDeep} />
        <path d={BUD} fill={P.sumac} />
        <path d={SWIRL} fill="none" stroke={P.sumacDeep} strokeWidth={2.6} />
        <path d={PETAL_L} fill={P.sumacLit} />
        <path d={PETAL_R} fill={P.sumac} />
      </g>
    </svg>
  )
}

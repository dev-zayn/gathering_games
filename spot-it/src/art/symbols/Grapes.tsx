import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P, str } from '../ink'

// The stem curling up, the vine leaf behind it, then the berries row by row
// from the back (darker) to the tip of the bunch.
const STEM = 'M50 28Q46 18 40 12'
const LEAF = 'M52 26Q50 12 62 9Q68 3 76 8Q86 8 87 17Q90 26 80 29Q70 33 52 26Z'
const VEINS = 'M55 25L70 15M68 20L80 14M66 22L80 24'
const BACK = [
  [26, 36],
  [42, 34],
  [58, 34],
  [74, 36],
] as const
const FRONT = [
  [34, 51],
  [50, 50],
  [66, 51],
  [42, 66],
  [58, 66],
  [50, 80],
] as const

/** عنب: a purple bunch of grapes with its green vine leaf. */
export function Grapes({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={STEM} fill="none" strokeWidth={9} />
        <path d={STEM} fill="none" stroke={P.wood} strokeWidth={4} />
        <path d={LEAF} fill={P.leaf} />
        <path d={VEINS} fill="none" stroke={P.leafDeep} strokeWidth={2.4} />
        {BACK.map(([x, y]) => (
          <circle key={str`${x} ${y}`} cx={x} cy={y} r={9.5} fill={P.plumDeep} />
        ))}
        {FRONT.map(([x, y]) => (
          <g key={str`${x} ${y}`}>
            <circle cx={x} cy={y} r={9.5} fill={P.plum} />
            <path d={str`M${x - 4} ${y - 1}Q${x - 4} ${y - 4} ${x - 1} ${y - 5}`} fill="none" stroke={P.plumLit} strokeWidth={2.6} />
          </g>
        ))}
      </g>
    </svg>
  )
}

import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P, str } from '../ink'

// The round fruit with its shadow side and lit cheek, the stem stub, the one
// leaf off it, and the dimples of the peel.
const FRUIT = 'M50 24C68 24 82 38 82 56C82 74 68 88 50 88C32 88 18 74 18 56C18 38 32 24 50 24Z'
const SHADE = 'M50 88C68 88 82 74 82 56C82 45 77 37 70 32C76 60 66 80 40 87Q45 88 50 88Z'
const LIT = 'M27 46Q31 33 44 29Q34 38 32 54Z'
const LEAF = 'M53 24Q60 8 84 9Q78 28 53 24Z'
const STEM = 'M47 27L48 19H53L54 27Z'
const DIMPLES = [
  [40, 44],
  [60, 40],
  [50, 58],
  [66, 62],
  [36, 70],
  [56, 76],
  [70, 48],
] as const

/** برتقالة: a round orange with its stem and one green leaf. */
export function Orange({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={FRUIT} fill={P.ink} transform="translate(0 3)" />
        <path d={FRUIT} fill={P.orange} />
        <path d={SHADE} fill={P.orangeDeep} stroke="none" />
        <path d={LIT} fill={P.orangeLit} stroke="none" />
        {DIMPLES.map(([x, y]) => (
          <circle key={str`${x} ${y}`} cx={x} cy={y} r={1.8} fill={P.orangeDeep} stroke="none" />
        ))}
        <path d={FRUIT} fill="none" />
        <path d={STEM} fill={P.woodDeep} />
        <path d={LEAF} fill={P.leaf} />
        <path d="M56 22Q68 14 78 13" fill="none" stroke={P.leafLit} strokeWidth={2.4} />
        <path d="M27 60Q26 46 34 38" fill="none" stroke={P.white} strokeWidth={2.6} />
      </g>
    </svg>
  )
}

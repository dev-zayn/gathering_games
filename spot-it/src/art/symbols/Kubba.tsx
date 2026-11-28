import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P, str } from '../ink'

// One fat fried torpedo, laid level and then tipped (TILT), its darker
// underside, the lit top and the fried crumbs on its crust.
const KUBBA = 'M16 50C26 45 31 27 50 27C69 27 74 45 84 50C74 55 69 73 50 73C31 73 26 55 16 50Z'
const UNDER = 'M16 50C28 56 38 62 50 62C62 62 72 56 84 50C74 55 69 73 50 73C31 73 26 55 16 50Z'
const LIT = 'M30 40C34 34 42 32 50 32C58 32 64 34 69 39C60 36 42 36 30 40Z'
const TILT = 'rotate(-32 50 50)'
const CRUMBS = [
  [34, 46, P.woodLit],
  [44, 42, P.breadLit],
  [56, 47, P.woodLit],
  [66, 43, P.breadLit],
  [50, 54, P.woodLit],
  [40, 56, P.woodDeep],
  [62, 57, P.woodDeep],
  [74, 50, P.woodLit],
] as const

/** كبّة: one chubby fried kubba, dark brown and crumbed. */
export function Kubba({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <g transform="translate(0 3)">
          <path d={KUBBA} fill={P.ink} transform={TILT} />
        </g>
        <g transform={TILT}>
          <path d={KUBBA} fill={P.wood} />
          <path d={UNDER} fill={P.woodDeep} stroke="none" />
          <path d={LIT} fill={P.woodLit} stroke="none" />
          {CRUMBS.map(([x, y, c]) => (
            <circle key={str`${x} ${y}`} cx={x} cy={y} r={2.4} fill={c} stroke="none" />
          ))}
          <path d={KUBBA} fill="none" />
          <path d="M30 37Q40 31 52 30" fill="none" stroke={P.white} strokeWidth={2.4} />
        </g>
      </g>
    </svg>
  )
}

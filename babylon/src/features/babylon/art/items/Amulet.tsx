import type { ReactNode } from 'react'
import { around, circle, polar } from '../geom'
import { P } from '../palette'
import { Relief } from '../Relief'
import { CLAY } from '../tones'

const CX = 50
const CY = 56
const DISC = circle(CX, CY, 35)
const LUG = 'M42 22Q42 11 50 11Q58 11 58 22Z'
const FACE = circle(CX, CY, 25)
const DOTS = around(16, (deg) => {
  const [x, y] = polar(CX, CY, 30.4, deg)
  return circle(x, y, 1.3)
})

/** An omen: a round fired-clay amulet on a cord, its glyph on a cream face pressed into it. */
export function Amulet({ children }: { children: ReactNode }) {
  return (
    <g>
      <path d="M50 2V14" stroke={P.clayDark} strokeWidth={2.6} strokeLinecap="round" />
      <Relief figure={{ parts: [`${LUG}${DISC}`], holes: circle(50, 17.4, 2.6) }} tone={CLAY} rim={1.6} edge={1.8} />
      <path d={DOTS} fill={P.clayDeep} />
      <path d={FACE} fill={P.clayDeep} />
      <path d={FACE} fill={P.tablet} transform="translate(1.4 1.4)" />
      <path d={FACE} fill="none" stroke={P.clayDark} strokeWidth={1.4} />
      {children}
    </g>
  )
}

import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// Facing left: the canopy on its posts over the open sides, the nose and tub.
const ROOF = 'M16 26Q16 12 30 12H82Q88 12 88 18V24H22Z'
const BODY = 'M22 24H33V58H48V46Q48 42 52 42H84Q88 42 88 46V68Q88 74 82 74H40Q34 74 33 68Q28 64 18 64Q12 63 12 56V48Q14 34 22 24Z'
const SCREEN = 'M23 28H30V44H16Q18 35 23 28Z'
const SEAT = 'M54 42V33Q54 29 58 29H78Q82 29 82 33V42Z'
const POSTS = 'M48 24V42M86 24V42'

/** تكتك: Baghdad's tuk-tuk in profile, red, a yellow canopy, three wheels. */
export function Tuktuk({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <circle cx={25} cy={79} r={8} fill={P.ink} transform="translate(0 3)" />
        <circle cx={70} cy={78} r={10} fill={P.ink} transform="translate(0 3)" />
        <circle cx={81} cy={75} r={9} fill={P.nightLit} />
        <path d={POSTS} fill="none" strokeWidth={7} />
        <path d={POSTS} fill="none" stroke={P.stoneLit} strokeWidth={2.6} />
        <path d={SEAT} fill={P.sumacDeep} />
        <path d={ROOF} fill={P.turmeric} />
        <path d="M22 18Q24 16 30 16H58" fill="none" stroke={P.turmericLit} strokeWidth={3} />
        <path d={BODY} fill={P.sumac} />
        <path d={SCREEN} fill={P.skyLit} />
        <path d="M50 62H85M16 58H30" fill="none" stroke={P.sumacLit} strokeWidth={3} />
        <path d="M16 72Q18 66 25 66Q32 66 34 72" fill="none" strokeWidth={4} />
        <circle cx={15} cy={52} r={3.4} fill={P.turmericLit} />
        <circle cx={25} cy={79} r={8} fill={P.night} />
        <circle cx={70} cy={78} r={10} fill={P.night} />
        <circle cx={25} cy={79} r={3} fill={P.stoneLit} />
        <circle cx={70} cy={78} r={3.6} fill={P.stoneLit} />
      </g>
    </svg>
  )
}

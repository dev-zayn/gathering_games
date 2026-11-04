import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK } from './ink'

const BRICKS =
  'M18 40H26M34 40H42M50 40H58M16 70H24M50 68H60M16 80H22M52 88H60M20 88H26M16 56H17M60 56H62M70 34L76 32.5M78 40L84 38.5M70 66L76 64.5M78 74L84 72.5M72 82L78 80.5'

/** A little Baghdadi brick house with a shanasheel balcony, a slight 3/4 view, feet at y=95.
 *  `color` tints the door and balcony (its owner), `lit` turns the windows on. */
export function House({
  color = '#8a5a34',
  lit = false,
  className,
  style,
}: {
  color?: string
  lit?: boolean
  className?: string
  style?: CSSProperties
}) {
  const pane = lit ? '#ffd978' : '#2c3a5c'
  const sidePane = lit ? '#f0b94a' : '#223052'
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        {/* the flat roof inside its parapet */}
        <path d="M10 29L34 22H90L66 29Z" fill="#efbe85" />
        <path d="M18 27.5L36 24H80L64 27.5Z" fill="#7b4c26" stroke="none" />
        {/* the side wall, in shade */}
        <path d="M66 29L90 22V88L66 95Z" fill="#b87a45" />
        {/* the front wall */}
        <path d="M10 29H66V95H10Z" fill="#d9a066" />
        <path d="M10 29H66V34H10Z" fill="#efbe85" />
        <path d={BRICKS} fill="none" stroke="#a96d3a" strokeWidth={2} />
        {/* side windows */}
        <path d="M73 45L83 42V58L73 61Z" fill={sidePane} />
        <path d="M78 43.5V59.5" fill="none" strokeWidth={1.8} />
        {/* the shanasheel: a wooden box hung out over the street */}
        <path d="M58 42L66 40V62L58 64Z" fill={color} />
        <path d="M58 42L66 40V62L58 64Z" fill="#2a1c10" opacity={0.4} stroke="none" />
        <path d="M14 42H58V64H14Z" fill={color} />
        {/* the three arched windows and their lattice */}
        <path d="M18 60V49Q18 45 22.5 45Q27 45 27 49V60Z" fill={pane} strokeWidth={2} />
        <path d="M31.5 60V49Q31.5 45 36 45Q40.5 45 40.5 49V60Z" fill={pane} strokeWidth={2} />
        <path d="M45 60V49Q45 45 49.5 45Q54 45 54 49V60Z" fill={pane} strokeWidth={2} />
        <path d="M22.5 45V60M18 52.5H27M36 45V60M31.5 52.5H40.5M49.5 45V60M45 52.5H54" fill="none" strokeWidth={1.6} />
        {/* its little roof and its brackets */}
        <path d="M11 42L14 37H60L66 40L60 42Z" fill="#7b4c26" />
        <path d="M18 64V69L24 64M52 64V69L46 64M35 64L36 68L37 64" fill="#7b4c26" strokeWidth={2} />
        {/* ground-floor window */}
        <path d="M49 86V76Q49 72 54 72Q59 72 59 76V86Z" fill={pane} />
        <path d="M54 72V86M49 79H59" fill="none" strokeWidth={1.6} />
        <path d="M47 87H61" fill="none" strokeWidth={3} />
        {/* the door, the owner's colour */}
        <path d="M20 95V78Q20 70 29 70Q38 70 38 78V95Z" fill={color} />
        <path d="M23 95V79Q23 74 29 74Q35 74 35 79V95" fill="#2a1c10" opacity={0.2} stroke="none" />
        <circle cx={33.5} cy={84} r={1.7} fill="#ffd978" strokeWidth={1.4} />
        <path d="M17 95H41" fill="none" strokeWidth={3.5} />
      </g>
    </svg>
  )
}

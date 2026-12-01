import { cn } from '@/lib/utils'
import { arc, circle, INK } from '../kit'
import { P } from '../palette'

/** The ring broken where the four ticks cross it. */
const RING = [45, 135, 225, 315].map((a) => arc(50, 50, 29, a - 36, a + 36)).join('')
const TICKS = 'M50 3V25M50 75V97M3 50H25M75 50H97'
const CORNERS = 'M8 22V8H22M78 8H92V22M92 78V92H78M22 92H8V78'

/** Aiming: a yellow crosshair, its ring broken by the ticks, a dot at the heart and
 *  the cell's corners bracketed. */
export function AimMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g {...INK} fill="none" strokeLinecap="butt">
        <path d={`${RING}${TICKS}`} strokeWidth={13} strokeLinecap="round" />
        <path d={CORNERS} strokeWidth={10} strokeLinejoin="miter" />
        <path d={circle(50, 50, 6)} fill={P.ink} strokeWidth={5} />
        <path d={`${RING}${TICKS}`} stroke={P.yellow} strokeWidth={6.5} strokeLinecap="round" />
        <path d={CORNERS} stroke={P.yellow} strokeWidth={4.5} strokeLinejoin="miter" />
        <path d={circle(50, 50, 6)} fill={P.yellow} stroke="none" />
      </g>
    </svg>
  )
}

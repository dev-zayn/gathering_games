import { cn } from '@/lib/utils'
import { circle, INK, star } from '../kit'
import { P } from '../palette'

const RIBBON = 'M30 2H70L59 46H41Z'
const STRIPES = 'M38 2H44L47.2 46H44.4ZM56 2H62L55.6 46H52.8Z'
const RIBBON_SHADE = 'M50 2H70L59 46H50Z'
const STAR = star(50, 70, 8, 27, 19, 0)

/** A victory medal: a red, white and yellow ribbon, a gold eight-pointed star on a
 *  ring, a red heart with a gold star in it. */
export function Medal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g {...INK}>
        <path d={RIBBON} fill={P.red} strokeWidth={3} />
        <path d={STRIPES} fill={P.white} stroke="none" />
        <path d="M47.2 2H52.8L51 46H49Z" fill={P.yellow} stroke="none" />
        <path d={RIBBON_SHADE} fill={P.ink} stroke="none" opacity={0.18} />
        <path d={RIBBON} fill="none" strokeWidth={3} />
        <path d={circle(50, 45, 5)} fill="none" strokeWidth={7} />
        <path d={circle(50, 45, 5)} fill="none" stroke={P.yellow} strokeWidth={3} />
        <path d={STAR} fill={P.yellow} strokeWidth={3.4} />
        <path d={star(50, 71.5, 8, 21, 14.5, 0)} fill={P.yellowDeep} stroke="none" opacity={0.55} />
        <path d={star(50, 69, 8, 21, 14.5, 0)} fill={P.yellowLit} stroke="none" opacity={0.5} />
        <path d={circle(50, 70, 12.5)} fill={P.red} strokeWidth={2.8} />
        <path d={circle(50, 72, 10)} fill={P.redDeep} stroke="none" opacity={0.5} />
        <path d={star(50, 70.5, 5, 8, 3.4, 0)} fill={P.yellow} strokeWidth={1.8} />
      </g>
    </svg>
  )
}

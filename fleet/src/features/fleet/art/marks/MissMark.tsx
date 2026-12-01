import { cn } from '@/lib/utils'
import { circle, INK, polar } from '../kit'
import { P } from '../palette'

const RIPPLE = circle(50, 50, 39)
const RING = circle(50, 50, 23)
/** A few droplets, scattered (not a regular crown, which reads as a cog). */
const DROPS = ([[38, 33, 4.2], [150, 35, 3.4], [242, 33, 4]] as const)
  .map(([deg, r, s]) => {
    const [x, y] = polar(50, 50, r, deg)
    return circle(x, y, s)
  })
  .join('')

/** A miss: where the shot fell in the water, seen from above: a white splash at the
 *  heart, a ring of foam, a fainter ripple going out, a few droplets. */
export function MissMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g {...INK} fill="none">
        <path d={RIPPLE} strokeWidth={10} opacity={0.8} />
        <path d={RING} strokeWidth={17} />
        <path d={DROPS} fill={P.ink} strokeWidth={5} />
        <path d={circle(50, 50, 9)} fill={P.ink} strokeWidth={6} />
        <path d={RIPPLE} stroke={P.white} strokeWidth={4.5} opacity={0.6} />
        <path d={RING} stroke={P.white} strokeWidth={10} />
        <path d={RING} stroke={P.whiteDeep} strokeWidth={10} strokeDasharray="72 200" strokeLinecap="butt" />
        <path d={DROPS} fill={P.white} stroke="none" />
        <path d={circle(50, 50, 9)} fill={P.white} stroke="none" />
        <path d={circle(51.5, 52, 5)} fill={P.whiteDeep} stroke="none" />
      </g>
    </svg>
  )
}

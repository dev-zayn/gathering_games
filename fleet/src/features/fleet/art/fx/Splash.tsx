import { cn } from '@/lib/utils'
import { circle, INK } from '../kit'
import { P } from '../palette'

/** The column: broad at the water, torn into five jets at the top. */
const COLUMN =
  'M15 86C24 80 29 70 30.5 58L24 33L36 49L37 19L46.5 41L50 4L53.5 41L63 18L64 49L76 32L69.5 58C71 70 76 80 85 86Z'
const COLUMN_SHADE = 'M53.5 41L63 18L64 49L76 32L69.5 58C71 70 76 80 85 86H60C60 72 58 56 53.5 41Z'
const FALLS = 'M40 58L41.5 76M50 48V76M60 58L58.5 76'
const DROPS = `${circle(19, 24, 3.2)}${circle(30, 9, 2.6)}${circle(70, 7, 2.8)}${circle(83, 22, 3.2)}${circle(12, 46, 2.4)}${circle(88, 47, 2.4)}${circle(58, 5, 2)}`
const FOAM = 'M8 86C8 79 26 76 50 76C74 76 92 79 92 86C92 93 74 96 50 96C26 96 8 93 8 86Z'
const FOAM_SHADE = 'M8 86C8 93 26 96 50 96C74 96 92 93 92 86C85 90 70 91.5 50 91.5C30 91.5 15 90 8 86Z'

/** A water column thrown up where a shot falls in the sea: a white plume torn into
 *  jets at its top, droplets flung off them, a ring of foam at its foot. */
export function Splash({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g {...INK}>
        <path d={`${COLUMN}${DROPS}`} fill={P.ink} strokeWidth={6} />
        <path d={COLUMN} fill={P.white} stroke="none" />
        <path d={COLUMN_SHADE} fill={P.whiteDeep} stroke="none" />
        <path d={FALLS} fill="none" stroke={P.whiteDeep} strokeWidth={2.6} />
        <path d={DROPS} fill={P.white} stroke="none" />
        <path d={FOAM} fill={P.white} strokeWidth={4.5} />
        <path d={FOAM_SHADE} fill={P.seaLit} stroke="none" opacity={0.55} />
        <path d="M24 84C33 81 42 80.5 50 80.5" fill="none" stroke={P.whiteDeep} strokeWidth={2.4} />
      </g>
    </svg>
  )
}

import { cn } from '@/lib/utils'
import { circle } from '../geom'
import { LION } from '../keepers/beasts'
import { P } from '../palette'
import { CROWN, PETALS } from '../props/petals'
import { Relief } from '../Relief'
import { GOLD, WHITE } from '../tones'
import { BRICK_COURSES, BRICK_JOINTS, BRICK_LIT } from './back'
import { EDGE, FACE, GILT } from './frame'

/** A band of small white rosettes across the back, at height y. */
const BAND = (y: number) => [17, 33, 50, 67, 83].map((x) => circle(x, y, 3.6)).join('')
const HEARTS = (y: number) => [17, 33, 50, 67, 83].map((x) => circle(x, y, 1.5)).join('')

/** A card's back: lapis glazed brick in a gold line, white rosette bands top and bottom,
 *  a gold rosette and a little gold lion walking under it. 100 × 140. */
export function CardBack({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 140" aria-hidden className={cn('art', className)}>
      <path d={EDGE} fill={P.lapis} stroke={P.lapisDeep} strokeWidth={1.6} />
      <path d={GILT} fill={P.gold} />
      <path d={FACE} fill={P.lapis} />
      <path d={BRICK_LIT} stroke={P.lapisLit} strokeWidth={0.8} strokeOpacity={0.7} />
      <path d={BRICK_COURSES} stroke={P.lapisDeep} strokeWidth={1} />
      <path d={BRICK_JOINTS} stroke={P.lapisDeep} strokeWidth={1} />
      <path d="M5.2 20.5H94.8M5.2 119.5H94.8" stroke={P.gold} strokeWidth={1.4} />
      <path d="M5.2 5.2H94.8V20.5H5.2ZM5.2 119.5H94.8V134.8H5.2Z" fill={P.lapisDeep} fillOpacity={0.55} />
      <path d={`${BAND(13)}${BAND(127)}`} fill={P.white} stroke={P.lapisDeep} strokeWidth={0.8} />
      <path d={`${HEARTS(13)}${HEARTS(127)}`} fill={P.gold} />
      <g transform="translate(27 25) scale(0.46)">
        <Relief figure={{ parts: [PETALS] }} tone={GOLD} rim={2} edge={2.4} />
        <Relief figure={{ parts: [`${CROWN}${circle(50, 50, 14)}`] }} tone={WHITE} rim={1.6} edge={2} />
        <path d={circle(50, 50, 7.4)} fill={P.lapis} stroke={P.lapisDeep} strokeWidth={2} />
      </g>
      <svg x={20} y={70} width={60} height={50.6} viewBox="2 5 96 81">
        <Relief figure={LION} tone={GOLD} rim={2} edge={2.4} />
      </svg>
    </svg>
  )
}

import { circle, rrect, star } from '../geom'
import { P } from '../palette'
import { BADGE } from './layout'
import { wedge } from './wedges'
import type { Finish } from '@shared/run/types'

const { x, y, r } = BADGE
const DISC = circle(x, y, r)

/** A finish's small badge at the face's right edge, under the index: a lapis drop, a tablet, a gold piece. */
export function FinishBadge({ finish }: { finish: Finish }) {
  switch (finish) {
    case 'glazed':
      return (
        <g>
          <path d={DISC} fill={P.lapis} stroke={P.lapisDeep} strokeWidth={1.4} />
          <path d={`M${String(x)} ${String(y - 5)}Q${String(x + 4.4)} ${String(y + 0.6)} ${String(x + 3)} ${String(y + 2.6)}Q${String(x)} ${String(y + 5.6)} ${String(x - 3)} ${String(y + 2.6)}Q${String(x - 4.4)} ${String(y + 0.6)} ${String(x)} ${String(y - 5)}Z`} fill={P.glaze} />
          <circle cx={x - 1.2} cy={y + 1} r={1.1} fill={P.white} />
        </g>
      )
    case 'inscribed':
      return (
        <g>
          <path d={rrect(x - r, y - r * 0.85, r * 2, r * 1.7, 2.6)} fill={P.tablet} stroke={P.clayDeep} strokeWidth={1.4} />
          <path d={`${wedge(x - 4.6, y - 2.4, 7)}${wedge(x - 4.6, y + 2.6, 5)}${wedge(x + 3, y - 1, 5, true)}`} fill={P.clayDark} />
        </g>
      )
    case 'golden':
      return (
        <g>
          <path d={DISC} fill={P.gold} stroke={P.goldDeep} strokeWidth={1.4} />
          <path d={circle(x, y, r - 2.4)} fill="none" stroke={P.goldDeep} strokeWidth={0.9} />
          <path d={star(x, y, 8, 4, 1.8)} fill={P.goldLit} />
        </g>
      )
  }
}

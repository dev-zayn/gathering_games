import { P, SUIT_INK } from '../palette'
import { MID } from './layout'
import { Jack } from './figures/Jack'
import { King } from './figures/King'
import { Queen } from './figures/Queen'
import type { Suit } from '@shared/run/types'

/** The niche the figure stands in: a round-topped stele. */
const NICHE = `M${String(MID - 23)} 124V38A23 23 0 0 1 ${String(MID + 23)} 38V124Z`

/** J, Q or K: a small Babylonian figure in a stele's niche, dressed in the suit's ink. */
export function Court({ rank, suit }: { rank: 11 | 12 | 13; suit: Suit }) {
  const ink = SUIT_INK[suit]
  return (
    <g>
      <path d={NICHE} fill={P.ivoryDeep} stroke={P.gold} strokeWidth={1.4} />
      <path d={`M${String(MID - 23)} 120.6H${String(MID + 23)}`} stroke={P.gold} strokeWidth={1.4} />
      <g transform={`translate(${String(MID - 20)} 19)`}>
        {rank === 13 ? <King ink={ink} /> : rank === 12 ? <Queen ink={ink} /> : <Jack ink={ink} />}
      </g>
    </g>
  )
}

import type { Finish, Rank, Suit } from '@shared/run/types'
import { cn } from '@/lib/utils'
import { P, SUIT_CLOTH } from '../palette'
import { Pixels } from '../Pixels'
import { faceRows, H, TOKEN, TOKEN_AT, W } from './face'

interface Props {
  rank: Rank
  suit: Suit
  finish?: Finish | null
  silenced?: boolean
  className?: string
}

/** A card's face in pixels: the index big at the top right (and bottom left), pips, the ace's sunburst or a court figure, the finish's badge; silenced, dimmed under a ruby token. */
export function CardFace({ rank, suit, finish, silenced, className }: Props) {
  return (
    <svg viewBox={`0 0 ${String(W)} ${String(H)}`} aria-hidden className={cn('art', className)} shapeRendering="crispEdges">
      <Pixels rows={faceRows(rank, suit, finish ?? null)} cloth={SUIT_CLOTH[suit]} />
      {silenced && (
        <>
          <path d={`M1 0H${String(W - 1)}V1H${String(W)}V${String(H - 1)}H${String(W - 1)}V${String(H)}H1V${String(H - 1)}H0V1H1Z`} fill={P.lacquer} opacity={0.5} />
          <Pixels rows={TOKEN} x={TOKEN_AT[0]} y={TOKEN_AT[1]} />
        </>
      )}
    </svg>
  )
}

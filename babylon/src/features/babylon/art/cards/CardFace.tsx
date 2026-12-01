import { cn } from '@/lib/utils'
import { P } from '../palette'
import { AceRosette } from './AceRosette'
import { CardIndex } from './CardIndex'
import { Court } from './Court'
import { FinishBadge } from './FinishBadge'
import { FinishSheen } from './FinishSheen'
import { FinishWash } from './FinishWash'
import { EDGE, FACE, GILT } from './frame'
import { Pips } from './Pips'
import { SilenceSeal } from './SilenceSeal'
import type { Finish, Rank, Suit } from '@shared/run/types'

function Middle({ rank, suit }: { rank: Rank; suit: Suit }) {
  if (rank === 14) return <AceRosette suit={suit} />
  if (rank === 11 || rank === 12 || rank === 13) return <Court rank={rank} suit={suit} />
  return <Pips count={rank} suit={suit} />
}

/** A card's face, 100 × 140: ivory in a gold-and-lapis edge, the index top-right (and
 *  bottom-left, turned), pips, the ace's rosette or a court figure in the middle.
 *  `finish` glazes, inscribes or gilds it; `silenced` dims it under a keeper's wax seal. */
export function CardFace({
  rank,
  suit,
  finish = null,
  silenced = false,
  className,
}: {
  rank: Rank
  suit: Suit
  finish?: Finish | null
  silenced?: boolean
  className?: string
}) {
  return (
    <svg viewBox="0 0 100 140" aria-hidden className={cn('art', className)}>
      <path d={EDGE} fill={P.lapis} stroke={P.lapisDeep} strokeWidth={1.6} />
      <path d={GILT} fill={P.gold} />
      <path d={FACE} fill={P.ivory} />
      {finish && <FinishWash finish={finish} />}
      <Middle rank={rank} suit={suit} />
      <CardIndex rank={rank} suit={suit} />
      <CardIndex rank={rank} suit={suit} flip />
      {finish && <FinishSheen finish={finish} />}
      {finish && <FinishBadge finish={finish} />}
      {silenced && <SilenceSeal />}
    </svg>
  )
}

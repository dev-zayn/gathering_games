import type { Lot } from '@shared/protocol'
import { DeedCard } from '@/features/monopoly/docs'
import { Hotel, House } from '@/features/monopoly/art/props'
import { lotName } from './lib/words'

/** What's under the hammer: a deed's paper, or one of the last buildings. */
export function AuctionLot({ lot }: { lot: Lot }) {
  if (lot.kind === 'deed') {
    return (
      <DeedCard tile={lot.tile} compact live className="w-22 shrink-0 -rotate-3" />
    )
  }
  const Art = lot.kind === 'hotel' ? Hotel : House
  return (
    <div className="flex w-22 shrink-0 -rotate-3 flex-col items-center rounded-control paper-face p-1.5 shadow-court">
      <Art className="size-14" />
      <p className="text-center font-deed text-13 leading-tight font-bold">{lotName(lot)}</p>
    </div>
  )
}

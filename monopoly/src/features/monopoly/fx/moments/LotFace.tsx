import { Hotel, House } from '@/features/monopoly/art/props'
import { DeedCard } from '@/features/monopoly/docs/DeedCard'
import type { Lot } from '@shared/protocol'

/** What is under the hammer: a deed, or one of the last buildings. */
export function LotFace({ lot }: { lot: Lot }) {
  if (lot.kind === 'deed') return <DeedCard tile={lot.tile} className="w-full" />
  if (lot.kind === 'house') return <House className="mx-auto size-24" />
  return <Hotel className="mx-auto size-28" />
}

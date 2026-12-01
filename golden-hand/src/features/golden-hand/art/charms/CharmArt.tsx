import type { CharmId } from '@shared/run/types'
import { PixelSprite } from '../PixelSprite'
import { charmRows } from './medallion'

/** A charm: a gold pixel medallion (brass, emerald-set or ruby-set by rarity) with its emblem on a black field. */
export function CharmArt({ id, className }: { id: CharmId; className?: string }) {
  return <PixelSprite rows={charmRows(id)} className={className} />
}

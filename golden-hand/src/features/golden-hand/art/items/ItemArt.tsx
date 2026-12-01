import type { HandType, ItemId, TrickId } from '@shared/run/types'
import { PixelSprite } from '../PixelSprite'
import { ticketRows } from './tickets'
import { trickRows } from './tricks'

/** A held item in pixels: a ticket (cream, the hand it raises in tiny cards) or a magician's trick (a black card with a gold-framed glyph). */
export function ItemArt({ id, className }: { id: ItemId; className?: string }) {
  const rows = id.startsWith('ticket:') ? ticketRows(id.slice(7) as HandType) : trickRows(id as TrickId)
  return <PixelSprite rows={rows} className={className} />
}

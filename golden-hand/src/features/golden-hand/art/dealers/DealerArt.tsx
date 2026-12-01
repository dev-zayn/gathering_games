import type { DealerId } from '@shared/run/types'
import { PixelSprite } from '../PixelSprite'
import { dealerRows } from './tile'

/** A floor's dealer: a pixel bust in gold line and fill on a black lacquer tile in a stepped gold frame. */
export function DealerArt({ id, className }: { id: DealerId; className?: string }) {
  return <PixelSprite rows={dealerRows(id)} className={className} />
}

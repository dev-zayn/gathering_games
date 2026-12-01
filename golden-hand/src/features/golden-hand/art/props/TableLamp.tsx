import { PixelSprite } from '../PixelSprite'
import { LAMP } from './sprites'

/** An ordinary table's icon: a green-shaded lamp over a card table, in pixels. */
export function TableLamp({ className }: { className?: string }) {
  return <PixelSprite rows={LAMP} className={className} />
}

import { PixelSprite } from '../PixelSprite'
import { ENTRANCE } from './facade'

/** The club's facade at night in pixels: stepped deco towers, a gold sunburst over tall doors, marquee bulbs; the doorway dark so words can sit on it. */
export function Entrance({ className }: { className?: string }) {
  return <PixelSprite rows={ENTRANCE} className={className} />
}

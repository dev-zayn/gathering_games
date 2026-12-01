import { PixelSprite } from '../PixelSprite'
import { BACK } from './back'

/** A card's back: black lacquer, a gold sunburst in a lozenge, fans in the corners, a gold frame. */
export function CardBack({ className }: { className?: string }) {
  return <PixelSprite rows={BACK} className={className} />
}

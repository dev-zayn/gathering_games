import { PixelSprite } from '../PixelSprite'
import { SUNBURST } from './sprites'

/** A deco sunburst in pixels: long and short gold rays round a ringed sun. */
export function Sunburst({ className }: { className?: string }) {
  return <PixelSprite rows={SUNBURST} className={className} />
}

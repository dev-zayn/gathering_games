import { PixelSprite } from '../PixelSprite'
import { CHIP } from './sprites'

/** The money: a gold pixel casino chip with cream edge inserts. */
export function Chip({ className }: { className?: string }) {
  return <PixelSprite rows={CHIP} className={className} />
}

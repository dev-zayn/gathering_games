import { PixelTag } from '@/components/game/PixelTag'
import { PixelSprite } from '@/components/PixelSprite'
import { cn } from '@/lib/utils'

/** The cabinet's marquee art: the eye sprite, the name in neon, «QUICK EYE» in pixels. `live` lets the eye hop. */
export function Logo({ live = false, className }: { live?: boolean; className?: string }) {
  return (
    <div className={cn('flex flex-col items-center gap-1.5', className)}>
      <PixelSprite name="eye" className={cn('size-16 short:size-12', live && 'animate-sprite-hop')} />
      <h1 className="font-display text-40 leading-none font-extrabold text-neon glow-text short:text-32">لگطها!</h1>
      <PixelTag className="text-coin">QUICK EYE</PixelTag>
    </div>
  )
}

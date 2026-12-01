import { cn } from '@/lib/utils'
import { CardFace } from '../art/cards'

/** Three cards fanned in a hand: an ace of stars between a king of suns and a queen of crescents. */
export function CardFan({ className }: { className?: string }) {
  return (
    <span dir="ltr" aria-hidden className={cn('relative inline-flex aspect-[1.4] items-end justify-center', className)}>
      <CardFace rank={13} suit="heart" className="absolute bottom-0 h-[88%] origin-bottom -translate-x-[38%] -rotate-14 drop-shadow-[0_4px_4px_rgb(0_0_0/0.45)]" />
      <CardFace rank={12} suit="diamond" className="absolute bottom-0 h-[88%] origin-bottom translate-x-[38%] rotate-14 drop-shadow-[0_4px_4px_rgb(0_0_0/0.45)]" />
      <CardFace rank={14} suit="club" className="absolute bottom-[4%] h-[92%] drop-shadow-[0_6px_6px_rgb(0_0_0/0.5)]" />
    </span>
  )
}

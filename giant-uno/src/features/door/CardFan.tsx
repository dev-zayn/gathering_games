import { cardOf } from '@shared/data/deck'
import { CardFace } from '@/features/giant-uno/cards/CardFace'
import { cn } from '@/lib/utils'

/** A few cards fanned in a hand: the door's pictures. Ids from the deck. */
export function CardFan({ ids, className }: { ids: readonly number[]; className?: string }) {
  const mid = (ids.length - 1) / 2
  return (
    <span aria-hidden className={cn('flex items-end justify-center', className)} dir="ltr">
      {ids.map((id, i) => (
        <span
          key={id}
          className="w-1/2 shrink-0 origin-bottom"
          // Each card by its place in the fan: overlapping the one before, turned and dropped away from the middle.
          style={{ marginInlineStart: i === 0 ? 0 : '-18%', rotate: `${String((i - mid) * 14)}deg`, translate: `0 ${String(Math.abs(i - mid) * 6)}%` }}
        >
          <CardFace card={cardOf(id)} label={false} className="w-full shadow-card" />
        </span>
      ))}
    </span>
  )
}

import type { Role } from '@shared/data/mafia-roles'
import { CardBack } from '@/features/mafia/art/CardBack'
import { RoleCard } from '@/features/mafia/cards/RoleCard'
import { cn } from '@/lib/utils'

/** A few role cards fanned in a hand, some face down: the door's pictures. */
export function CardFan({ cards, className }: { cards: readonly (Role | 'back')[]; className?: string }) {
  const mid = (cards.length - 1) / 2
  return (
    <span aria-hidden className={cn('flex items-end justify-center', className)} dir="ltr">
      {cards.map((card, i) => (
        <span
          // A still picture: the same cards in the same places, never reordered.
          // eslint-disable-next-line react-x/no-array-index-key
          key={i}
          className="w-1/2 shrink-0 origin-bottom"
          // Each card by its place in the fan: overlapping the one before, turned and dropped away from the middle.
          style={{ marginInlineStart: i === 0 ? 0 : '-22%', rotate: `${String((i - mid) * 13)}deg`, translate: `0 ${String(Math.abs(i - mid) * 6)}%` }}
        >
          {card === 'back' ? <CardBack className="w-full drop-shadow-lg" /> : <RoleCard role={card} size="sm" className="w-full shadow-paper" />}
        </span>
      ))}
    </span>
  )
}

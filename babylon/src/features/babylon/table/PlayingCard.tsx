import type { Card } from '@shared/run/types'
import { cn } from '@/lib/utils'
import { CardFace } from '../art/cards'
import { usePulse } from '../fx/pulse-store'
import { FloatWord } from './FloatWord'

/** One card as the table shows it, with the word it says when it scores. */
export function PlayingCard({ card, silenced, className }: { card: Card; silenced?: boolean; className?: string }) {
  const pulse = usePulse({ card: card.id })
  return (
    <span className={cn('relative block aspect-[5/7]', className)}>
      <CardFace rank={card.rank} suit={card.suit} finish={card.finish ?? undefined} silenced={silenced} className="size-full drop-shadow-[0_3px_3px_rgb(0_0_0/0.45)]" />
      {pulse && <FloatWord key={pulse.n} pulse={pulse} />}
    </span>
  )
}

import { cn } from '@/lib/utils'
import { CardBack } from '@/features/monopoly/docs'

const UNDER = ['st-deck-3', 'st-deck-2', 'st-deck-1'] as const

/** A deck on the table: a few cards thick, a little squint, the top one a real back. */
export function DeckStack({ deck, className }: { deck: 'chance' | 'chest'; className?: string }) {
  return (
    <div data-fx={`deck:${deck}`} className={cn('st-deck', className)}>
      <div className="st-deck-shade" />
      {UNDER.map((c) => (
        <div key={c} className={cn('st-deck-card', c)}>
          <CardBack deck={deck} className="st-deck-face" />
        </div>
      ))}
      <div className="st-deck-card">
        <CardBack deck={deck} className="st-deck-face" />
      </div>
    </div>
  )
}

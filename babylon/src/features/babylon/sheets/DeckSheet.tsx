import type { RunView } from '@shared/protocol'
import { SUITS } from '@shared/run/types'
import { RANK_LABELS, SUIT_NAMES } from '@shared/run'
import { cn } from '@/lib/utils'
import { SuitGlyph } from '../art/cards'
import { sheets } from './sheets-store'
import { SlabSheet } from './SlabSheet'

/** The whole deck by suit: what is still in the pile, and what is spent or in the hand (faint). */
export function DeckSheet({ run }: { run: RunView }) {
  const pile = new Set(run.pile)
  return (
    <SlabSheet title={`الكومة: ${String(run.pile.length)} من ${String(run.deck.length)}`} onClose={sheets.close}>
      <div className="flex flex-col gap-2 p-3">
        {SUITS.map((suit) => {
          const cards = run.deck.filter((c) => c.suit === suit).sort((a, b) => b.rank - a.rank)
          return (
            <section key={suit} aria-label={SUIT_NAMES[suit]} className="flex items-start gap-2">
              <SuitGlyph suit={suit} className="mt-1 size-6 shrink-0" />
              <ul dir="ltr" className="flex flex-wrap gap-1">
                {cards.map((c) => (
                  <li
                    key={c.id}
                    className={cn(
                      'grid h-7 min-w-6 place-items-center rounded-control border px-1 font-num text-13 font-bold',
                      pile.has(c.id) ? 'border-paper-soft/50 bg-paper-lit' : 'border-transparent text-paper-soft/50',
                      c.finish && pile.has(c.id) && 'ring-2 ring-turquoise',
                    )}
                  >
                    {RANK_LABELS[c.rank]}
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </SlabSheet>
  )
}

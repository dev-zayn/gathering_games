import type { CSSProperties } from 'react'
import { m } from 'framer-motion'
import type { RunView } from '@shared/protocol'
import type { Card } from '@shared/run/types'
import { silenced } from '../lib/run'
import { PlayingCard } from './PlayingCard'

/** The cards of the play being counted, laid out in a row in the middle of the table. */
export function TableRow({ run, ids, cards }: { run: RunView; ids: readonly number[]; cards: Readonly<Record<number, Card>> }) {
  return (
    <div className="flex min-h-[calc(var(--tw)*1.4)] items-end justify-center gap-1.5" style={{ '--tw': 'min(64px, calc((100vw - 3rem) / 5.4))' } as CSSProperties}>
      {ids.map((id) => {
        const card = cards[id]
        if (!card) return null
        return (
          <m.div key={id} layoutId={`card-${String(id)}`} transition={{ type: 'spring', stiffness: 420, damping: 34 }} className="w-[var(--tw)]">
            <PlayingCard card={card} silenced={silenced(run, card)} />
          </m.div>
        )
      })}
    </div>
  )
}

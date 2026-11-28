import { useState } from 'react'
import type { UnoCard } from '@shared/protocol'
import { CardFace } from '../cards/CardFace'
import { sortHand } from '../lib/cards'
import { TablePanel } from './TablePanel'

/** After a challenge, the challenger sees the hand it was about, until their next move or a tap on ×. */
export function ShownHand({ shown }: { shown: { name: string; cards: UnoCard[] } }) {
  const key = `${shown.name}:${shown.cards.map((c) => c.id).join(',')}`
  const [closed, setClosed] = useState('')
  if (closed === key) return null
  return (
    <TablePanel
      title={`ورق ${shown.name}`}
      dim={false}
      onClose={() => {
        setClosed(key)
      }}
    >
      <div className="flex flex-wrap justify-center gap-2" dir="ltr">
        {sortHand(shown.cards).map((card) => (
          <CardFace key={card.id} card={card} className="w-14 shadow-card" />
        ))}
      </div>
    </TablePanel>
  )
}

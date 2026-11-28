import { useState } from 'react'
import type { UnoCard } from '@shared/protocol'
import { CardFace } from '../cards/CardFace'
import { anchor } from '../fx/anchors'
import type { Origin } from '../fx/use-play-origin'
import { tiltOf } from '../lib/cards'
import { TopCard } from './TopCard'

/** The pile: the card to match on top, the two before it showing under it at their own tilts. */
export function DiscardPile({ top, origin }: { top: UnoCard | null; origin: Origin | null }) {
  const [shown, setShown] = useState(top)
  const [under, setUnder] = useState<UnoCard[]>([])
  if (shown?.id !== top?.id) {
    setShown(top)
    // A new hand's first card starts a fresh pile.
    setUnder(shown && origin?.from !== 'deck' ? [...under, shown].slice(-2) : [])
  }
  return (
    <div ref={anchor('pile')} className="relative aspect-2/3 w-26 shrink-0 short:w-22">
      {under.map((card) => (
        <div key={card.id} aria-hidden className="absolute inset-0" style={{ rotate: `${String(tiltOf(card.id))}deg` }}>
          <CardFace card={card} label={false} className="w-full shadow-card" />
        </div>
      ))}
      {top && <TopCard key={top.id} card={top} origin={origin?.card === top.id ? origin : null} />}
    </div>
  )
}

import { useState } from 'react'
import type { UnoView } from '@shared/protocol'

/** Where the card now on top of the pile came from: your hand, the deck (a new hand's first card), or a seat. */
export type Origin = { card: number; from: 'you' | 'deck' } | { card: number; from: 'seat'; seat: string }

function originOf(prev: UnoView, view: UnoView): Origin | null {
  const top = view.top
  if (!top || top.id === prev.top?.id) return null
  if (prev.hand.some((c) => c.id === top.id)) return { card: top.id, from: 'you' }
  if (prev.handNo !== view.handNo || prev.phase === 'between' || !prev.top) return { card: top.id, from: 'deck' }
  return { card: top.id, from: 'seat', seat: prev.turn }
}

/** The last play's origin, worked out as each view arrives (from the view before it). */
export function usePlayOrigin(view: UnoView): Origin | null {
  const [prev, setPrev] = useState(view)
  const [origin, setOrigin] = useState<Origin | null>(null)
  if (prev !== view) {
    setPrev(view)
    const found = originOf(prev, view)
    if (found) setOrigin(found)
  }
  return origin
}

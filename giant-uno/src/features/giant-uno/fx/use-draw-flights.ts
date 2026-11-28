import { useEffect, useRef } from 'react'
import type { UnoView } from '@shared/protocol'
import { rectOf } from './anchors'
import { flightStore } from './flights'

/** When another player's hand grows (drew, was hit, was caught), card backs fly from the deck to their seat. */
export function useDrawFlights(view: UnoView): void {
  const prev = useRef<UnoView | null>(null)
  useEffect(() => {
    const before = prev.current
    prev.current = view
    if (before?.handNo !== view.handNo) return
    const deck = rectOf('deck')
    if (!deck) return
    for (const seat of view.seats) {
      const was = before.seats.find((s) => s.id === seat.id)
      const gained = was ? seat.count - was.count : 0
      const to = rectOf(`seat:${seat.id}`)
      if (seat.you || gained <= 0 || !to) continue
      for (let i = 0; i < Math.min(gained, 6); i++) flightStore.launch(deck, to, i * 90)
    }
  }, [view])
}

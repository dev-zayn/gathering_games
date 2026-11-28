import { useState } from 'react'
import type { UnoView } from '@shared/protocol'

export interface Arrivals {
  /** The cards that came into your hand with the latest view, in the order they came. */
  ids: readonly number[]
  /** A new hand dealt (or the table just opened): they come one by one. */
  dealing: boolean
}

/** The cards new to your hand since the view before; the table's first view deals the whole hand. */
export function useArrivals(view: UnoView): Arrivals {
  const [prev, setPrev] = useState<UnoView | null>(null)
  const [arrivals, setArrivals] = useState<Arrivals>({ ids: [], dealing: true })
  if (prev !== view) {
    setPrev(view)
    if (prev === null) {
      setArrivals({ ids: view.hand.map((c) => c.id), dealing: true })
    } else {
      const had = new Set(prev.hand.map((c) => c.id))
      const ids = view.hand.filter((c) => !had.has(c.id)).map((c) => c.id)
      if (ids.length > 0) setArrivals({ ids, dealing: prev.handNo !== view.handNo })
    }
  }
  return arrivals
}

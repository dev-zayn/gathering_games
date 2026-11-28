import { useSyncExternalStore } from 'react'

/** A card back flying across the table (from the deck to a seat that drew). */
export interface Flight {
  id: number
  from: DOMRect
  to: DOMRect
  /** ms before it leaves. */
  delay: number
}

let flights: readonly Flight[] = []
let next = 1
const listeners = new Set<() => void>()
const emit = () => {
  for (const fn of listeners) fn()
}

export const flightStore = {
  launch: (from: DOMRect, to: DOMRect, delay = 0): void => {
    flights = [...flights, { id: next++, from, to, delay }]
    emit()
  },
  land: (id: number): void => {
    flights = flights.filter((f) => f.id !== id)
    emit()
  },
  subscribe: (fn: () => void): (() => void) => {
    listeners.add(fn)
    return () => {
      listeners.delete(fn)
    }
  },
}

export const useFlights = (): readonly Flight[] => useSyncExternalStore(flightStore.subscribe, () => flights)

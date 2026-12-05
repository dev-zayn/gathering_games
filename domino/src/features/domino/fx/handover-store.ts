import { useSyncExternalStore } from 'react'

// Friends passing one phone: whose hand is face up now. A turn passing to another seat
// turns the hand face down behind a curtain until the next player says it is them.

let shown: number | null = null
const listeners = new Set<() => void>()

export const handoverStore = {
  get: (): number | null => shown,
  set(next: number | null): void {
    if (next === shown) return
    shown = next
    listeners.forEach((l) => {
      l()
    })
  },
  subscribe: (l: () => void): (() => void) => {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
}

export const useHandover = (): number | null => useSyncExternalStore(handoverStore.subscribe, handoverStore.get)

import { useSyncExternalStore } from 'react'

// The tile in the air right now: which spot of the chain it is landing on (its key in the
// board) and from whose side it was thrown. The play's script sets it; the board flies that
// tile in from the thrower and leaves every other one still. Null: nothing thrown.

export interface Landing {
  key: string
  /** Thrown from this phone's own hand (from below), or from across the table (from above). */
  fromBelow: boolean
}

let landing: Landing | null = null
const listeners = new Set<() => void>()

export const landingStore = {
  get: (): Landing | null => landing,
  set(next: Landing | null): void {
    landing = next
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

export const useLanding = (): Landing | null => useSyncExternalStore(landingStore.subscribe, landingStore.get)

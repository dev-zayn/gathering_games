import { useSyncExternalStore } from 'react'

// The die in the air: whose plate it is tumbling on, and the face it shows this
// instant. The roll's script moves it; the plates draw it. Null: nothing thrown now.

export interface Tumble {
  seat: number
  face: number
}

let tumble: Tumble | null = null
const listeners = new Set<() => void>()

export const dieStore = {
  get: (): Tumble | null => tumble,
  set(next: Tumble | null): void {
    tumble = next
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

export const useTumble = (): Tumble | null => useSyncExternalStore(dieStore.subscribe, dieStore.get)

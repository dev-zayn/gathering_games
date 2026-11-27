import { useSyncExternalStore } from 'react'

// Whether the director is still playing what already happened. The keys wait
// for it: a decision shows only when the table on screen has caught up.

let busy = false
const listeners = new Set<() => void>()

export const busyStore = {
  get: (): boolean => busy,
  set(next: boolean): void {
    if (next === busy) return
    busy = next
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

export const useBusy = (): boolean => useSyncExternalStore(busyStore.subscribe, busyStore.get)

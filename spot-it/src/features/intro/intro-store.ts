import { useSyncExternalStore } from 'react'

// Whether the title has begun to lift off the front door: the door's keys
// play their entrance then, not unseen under it. Once open, open for the
// page's life.

let open = false
const listeners = new Set<() => void>()

export const introStore = {
  open: (): void => {
    if (open) return
    open = true
    for (const fn of listeners) fn()
  },
  subscribe: (fn: () => void): (() => void) => {
    listeners.add(fn)
    return () => {
      listeners.delete(fn)
    }
  },
}

export const useIntroOpen = (): boolean => useSyncExternalStore(introStore.subscribe, () => open)

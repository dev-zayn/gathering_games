import { useSyncExternalStore } from 'react'

// Whom this phone voted for in the open vote. The view never says (a vote is
// secret, even from the host's table's other phones); this phone remembers its
// own tap, keyed by the vote it was cast in.

let pick: { key: string; id: string } | null = null
const listeners = new Set<() => void>()

export const pickStore = {
  set(key: string, id: string): void {
    pick = { key, id }
    listeners.forEach((l) => {
      l()
    })
  },
  get: (): { key: string; id: string } | null => pick,
  subscribe: (l: () => void): (() => void) => {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
}

/** This phone's pick in the vote named `key`, if it made one. */
export function usePick(key: string): string | null {
  const p = useSyncExternalStore(pickStore.subscribe, pickStore.get)
  return p?.key === key ? p.id : null
}

/** A vote's name: the hand and whether it is the runoff. */
export const voteKey = (hand: number, runoff: boolean): string => `${String(hand)}:${runoff ? 'runoff' : 'first'}`

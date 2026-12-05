import { useSyncExternalStore } from 'react'
import type { Tile } from '@shared/domino'

// The tile this phone has lifted from its hand to choose an end for (a tile that fits
// both ends). Null: nothing lifted. Cleared whenever the turn moves on.

let picked: Tile | null = null
const listeners = new Set<() => void>()

export const pickStore = {
  get: (): Tile | null => picked,
  set(next: Tile | null): void {
    if (next === picked) return
    picked = next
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

export const usePicked = (): Tile | null => useSyncExternalStore(pickStore.subscribe, pickStore.get)

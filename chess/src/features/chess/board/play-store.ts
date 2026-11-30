import { useSyncExternalStore } from 'react'
import type { Square } from '@shared/chess/types'

// What this phone's hand is doing on the board: the piece picked up, a pawn
// waiting for its promotion, the hint on show. Shared by the board's layers.

export interface PlayState {
  selected: Square | null
  /** A pawn brought to the last rank: which piece it becomes is asked. */
  promo: { from: Square; to: Square; droppedId: number | null } | null
  /** The computer's suggestion, drawn as an arrow. */
  hint: { from: Square; to: Square } | null
  /** The piece under the finger. */
  dragId: number | null
  /** The board this phone last moved on: no second move until the host's answer moves it on. */
  sent: string | null
}

const EMPTY: PlayState = { selected: null, promo: null, hint: null, dragId: null, sent: null }

let state: PlayState = EMPTY
const listeners = new Set<() => void>()

export const playStore = {
  get: (): PlayState => state,
  patch(next: Partial<PlayState>): void {
    state = { ...state, ...next }
    listeners.forEach((l) => {
      l()
    })
  },
  reset(): void {
    if (state === EMPTY) return
    state = EMPTY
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

export const usePlay = (): PlayState => useSyncExternalStore(playStore.subscribe, playStore.get)

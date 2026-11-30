import { useSyncExternalStore } from 'react'
import { applyEvent, shownFromFen, START, type Shown } from '@shared/shown'
import type { ChessEvent } from '@shared/protocol'

// The board as this phone is showing it (shared/shown.ts). The director moves
// it event by event as the theatre plays; the pieces, the marks and the plates
// draw from it, so nothing lands before the player has watched it go.

let shown: Shown = shownFromFen(START)
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((l) => {
    l()
  })
}

export const shownStore = {
  get: (): Shown => shown,
  /** Snaps to the truth: a phone just opened, or the theatre caught up. */
  snap(next: Shown): void {
    shown = next
    emit()
  },
  /** One event lands on the board. */
  apply(e: ChessEvent): void {
    shown = applyEvent(shown, e)
    emit()
  },
  subscribe: (l: () => void): (() => void) => {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
}

export const useShown = (): Shown => useSyncExternalStore(shownStore.subscribe, shownStore.get)

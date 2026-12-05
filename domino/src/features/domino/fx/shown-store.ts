import { useSyncExternalStore } from 'react'
import { applyEvent, EMPTY, type Shown } from '@shared/shown'
import type { DominoEvent } from '@shared/protocol'

// The game as this phone is showing it (shared/shown.ts). The director moves it event
// by event as the theatre plays; the board and the plates draw from it, so no tile
// lies on the table before it has been thrown there.

let shown: Shown = EMPTY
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
  /** One event lands. */
  apply(e: DominoEvent): void {
    shown = applyEvent(shown, e)
    emit()
  },
  /** A script moving part of the screen ahead of its event's landing (a tile dealt at a time). */
  patch(next: Partial<Shown>): void {
    shown = { ...shown, ...next }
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

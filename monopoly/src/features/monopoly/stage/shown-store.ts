import { useSyncExternalStore } from 'react'
import { applyEvent, type Shown } from '@shared/shown'
import type { MonoEvent } from '@shared/protocol'

// The table as this phone is showing it (shared/shown.ts). The director moves
// it event by event as the theatre plays; every board layer and the HUD draw
// from it, so nothing jumps ahead of what the player has watched.

const EMPTY: Shown = { tokens: {}, at: {}, cash: {}, jail: {}, out: {}, jailCards: {}, tiles: {}, houses: 32, hotels: 12, pot: 0, dice: null, turn: null, round: 0 }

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
  /** One event lands on the table. */
  apply(e: MonoEvent): void {
    const next = structuredClone(shown)
    applyEvent(next, e)
    shown = next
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

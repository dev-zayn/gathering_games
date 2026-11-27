import { useSyncExternalStore } from 'react'
import { applyEvent, type Shown } from '@shared/shown'
import type { SalfaEvent } from '@shared/protocol'

// The table as this phone is showing it (shared/shown.ts). The director moves
// it event by event as the theatre plays; the seats, the scores and the HUD
// draw from it, so nothing jumps ahead of what the player has watched.

const EMPTY: Shown = {
  mode: 'talk',
  phase: 'deal',
  hand: 0,
  category: '',
  ids: [],
  seen: {},
  turn: null,
  questions: 0,
  answers: 0,
  voted: {},
  pointed: {},
  runoff: false,
  accused: null,
  outsider: null,
  word: null,
  scores: {},
}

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
  apply(e: SalfaEvent): void {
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

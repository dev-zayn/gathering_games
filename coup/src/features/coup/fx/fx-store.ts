import { useSyncExternalStore } from 'react'
import type { Fx } from './plan'

// The effects on screen now: added as lines land (FxLayer), each removing
// itself when its animation ends. A store, not component state, so lines
// can be played from an effect.

export interface LiveFx {
  id: number
  fx: Fx
}

let items: LiveFx[] = []
let next = 1
const listeners = new Set<() => void>()

const emit = () => {
  listeners.forEach((l) => {
    l()
  })
}

export const fxStore = {
  add(list: Fx[]): void {
    if (list.length === 0) return
    items = [...items, ...list.map((fx) => ({ id: next++, fx }))]
    emit()
  },
  remove(id: number): void {
    items = items.filter((x) => x.id !== id)
    emit()
  },
  clear(): void {
    items = []
    emit()
  },
  subscribe: (l: () => void): (() => void) => {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
  get: (): LiveFx[] => items,
}

export const useLiveFx = (): LiveFx[] => useSyncExternalStore(fxStore.subscribe, fxStore.get)

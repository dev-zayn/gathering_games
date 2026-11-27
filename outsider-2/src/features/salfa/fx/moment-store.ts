import { useSyncExternalStore, type ReactElement } from 'react'

// What the two overlays hold right now. Scripts add a moment with its lifetime;
// it leaves by itself, and may well outlive the script that made it (a word
// still fading while the next event starts).

export type Layer = 'world' | 'big'

export interface Moment {
  id: number
  layer: Layer
  node: ReactElement
  run: number
  /** A tap on the screen may end it early. */
  skippable: boolean
}

const EMPTY: readonly Moment[] = []

let moments: readonly Moment[] = EMPTY
let next = 1
const timers = new Map<number, number>()
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((l) => {
    l()
  })
}

function drop(keep: (m: Moment) => boolean) {
  const left = moments.filter(keep)
  for (const m of moments) {
    if (keep(m)) continue
    window.clearTimeout(timers.get(m.id))
    timers.delete(m.id)
  }
  moments = left.length ? left : EMPTY
  emit()
}

export const momentStore = {
  add(layer: Layer, node: ReactElement, run: number, lifeMs: number, skippable: boolean): number {
    const id = next++
    moments = [...moments, { id, layer, node, run, skippable }]
    timers.set(
      id,
      window.setTimeout(() => {
        drop((m) => m.id !== id)
      }, lifeMs),
    )
    emit()
    return id
  },
  remove(id: number): void {
    drop((m) => m.id !== id)
  },
  /** A tap: this run's skippable moments go. */
  skip(run: number): void {
    drop((m) => m.run !== run || !m.skippable)
  },
  /** A run that failed or was cut: all it put up goes. */
  clearRun(run: number): void {
    drop((m) => m.run !== run)
  },
  clear(): void {
    drop(() => false)
  },
  get: (): readonly Moment[] => moments,
  subscribe: (l: () => void): (() => void) => {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
}

export const useMoments = (): readonly Moment[] => useSyncExternalStore(momentStore.subscribe, momentStore.get)

import { useSyncExternalStore } from 'react'
import * as sfx from '@/lib/sound'

// The cards this phone has lifted out of the hand, in the hand's order once sent.
// Never more than five; cleared when a play or a discard goes, and whenever a card
// leaves the hand.

export const MAX_PICK = 5

let picked: readonly number[] = []
const listeners = new Set<() => void>()

function put(next: readonly number[]) {
  picked = next
  listeners.forEach((l) => {
    l()
  })
}

export const selection = {
  get: (): readonly number[] => picked,
  toggle(id: number): void {
    if (picked.includes(id)) {
      sfx.pick(false)
      put(picked.filter((p) => p !== id))
    } else if (picked.length < MAX_PICK) {
      sfx.pick(true)
      put([...picked, id])
    }
  },
  /** Keeps only the cards still in the hand. */
  keep(hand: readonly number[]): void {
    const left = picked.filter((id) => hand.includes(id))
    if (left.length !== picked.length) put(left)
  },
  clear(): void {
    if (picked.length) put([])
  },
  subscribe: (l: () => void): (() => void) => {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
}

export const usePicked = (): readonly number[] => useSyncExternalStore(selection.subscribe, selection.get)

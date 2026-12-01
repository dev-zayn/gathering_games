import { useSyncExternalStore } from 'react'
import type { Delta } from '@shared/run/types'

// The count's beats, aimed at what speaks: a card on the table or a seal on the
// string shows its «+12» or «×2» when a pulse names it. Each pulse has its own
// number, so the same card speaking twice plays its word twice.

export type Tone = 'points' | 'mult' | 'times' | 'silver' | 'silenced' | 'grow'

export type Target = { card: number } | { seal: number }

export interface Pulse {
  n: number
  target: Target
  text: string
  tone: Tone
}

/** Each target's newest pulse: a word keeps floating after the next card has spoken. */
let pulses: Readonly<Record<string, Pulse>> = {}
let next = 1
const listeners = new Set<() => void>()

const keyOf = (t: Target): string => ('card' in t ? `c${String(t.card)}` : `s${String(t.seal)}`)

function put(p: Readonly<Record<string, Pulse>>) {
  pulses = p
  listeners.forEach((l) => {
    l()
  })
}

/** «+12», «+4»… in Latin digits; a multiplier «×1.5». */
export function wordsOf(add: Delta): { text: string; tone: Tone } {
  if (add.times !== undefined) return { text: `×${fmtMult(add.times)}`, tone: 'times' }
  if (add.mult !== undefined) return { text: `+${fmtMult(add.mult)}`, tone: 'mult' }
  if (add.silver !== undefined) return { text: `+${String(add.silver)}`, tone: 'silver' }
  return { text: `+${String(add.points ?? 0)}`, tone: 'points' }
}

/** A mult with at most one decimal. */
export const fmtMult = (n: number): string => (Number.isInteger(n) ? String(n) : n.toFixed(1))

export const pulseStore = {
  fire(target: Target, text: string, tone: Tone): void {
    const n = next++
    put({ ...pulses, [keyOf(target)]: { n, target, text, tone } })
  },
  clear(): void {
    if (Object.keys(pulses).length > 0) put({})
  },
  subscribe: (l: () => void): (() => void) => {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
}

/** The newest pulse aimed at this card or seal, or null. */
export function usePulse(t: Target): Pulse | null {
  const key = keyOf(t)
  return useSyncExternalStore(pulseStore.subscribe, () => pulses[key] ?? null)
}

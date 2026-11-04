import { useSyncExternalStore } from 'react'
import { diceRattle } from '@/lib/sound'
import { haptic } from '@/lib/miniapp'
import type { Point } from './lib/places'

// The roll key's fist: hold it and two dice shake above the key, rattling, the
// buzz rising; let go and they are in the air. The throw itself plays when the
// `roll` event comes back; if it does not within a second they drop away.

export type Fist = 'open' | 'shaking' | 'released' | 'dropped'

const WAIT_FOR_ROLL = 1000

let fist: Fist = 'open'
let shook = 0
let shaker = 0
let dropTimer = 0
/** Where the shaking dice are, for the throw to start from. */
let heldAt: Point | null = null
const listeners = new Set<() => void>()

function set(next: Fist) {
  fist = next
  listeners.forEach((l) => {
    l()
  })
}

/** Finger down on the roll key. */
export function shakeDice(): void {
  window.clearTimeout(dropTimer)
  window.clearInterval(shaker)
  shook = 0
  set('shaking')
  diceRattle()
  haptic('select')
  shaker = window.setInterval(() => {
    shook++
    // A finger gone without a release (it should not be): the fist does not rattle on for ever.
    if (shook > 40) {
      releaseDice()
      return
    }
    diceRattle()
    haptic(shook < 3 ? 'select' : shook < 6 ? 'short' : 'medium')
  }, 240)
}

/** Finger up: in the air, waiting for the host to answer. */
export function releaseDice(): void {
  window.clearInterval(shaker)
  if (fist !== 'shaking') return
  set('released')
  dropTimer = window.setTimeout(() => {
    set('dropped')
    dropTimer = window.setTimeout(() => {
      set('open')
    }, 420)
  }, WAIT_FOR_ROLL)
}

export const diceFist = {
  get: (): Fist => fist,
  subscribe: (l: () => void): (() => void) => {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
  setHeldAt(at: Point): void {
    heldAt = at
  },
  /** The throw is here: the fist opens. Where to throw from, if the dice were held. */
  take(): Point | null {
    const from = fist === 'open' || fist === 'dropped' ? null : heldAt
    window.clearInterval(shaker)
    window.clearTimeout(dropTimer)
    if (fist !== 'open') set('open')
    return from
  },
}

export const useFist = (): Fist => useSyncExternalStore(diceFist.subscribe, diceFist.get)

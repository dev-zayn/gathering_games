import { useSyncExternalStore } from 'react'
import type { Cell, Dir, Weapon } from '@shared/fleet/types'

// What this phone is aiming: the weapon picked, the cell, and a raid's way (a corner
// may run either way). Cleared after every attack sent.

export interface Aim {
  weapon: Weapon
  at: Cell | null
  dir: Dir | null
}

const IDLE: Aim = { weapon: 'shot', at: null, dir: null }

let aim: Aim = IDLE
const listeners = new Set<() => void>()

function put(next: Aim) {
  aim = next
  listeners.forEach((l) => {
    l()
  })
}

export const aimStore = {
  get: (): Aim => aim,
  weapon(weapon: Weapon): void {
    put({ weapon: aim.weapon === weapon ? 'shot' : weapon, at: null, dir: null })
  },
  at(cell: Cell, dir: Dir | null): void {
    put({ ...aim, at: cell, dir })
  },
  /** A raid from a corner: the other way. */
  turn(): void {
    if (aim.dir) put({ ...aim, dir: aim.dir === 'h' ? 'v' : 'h' })
  },
  clear(): void {
    put(IDLE)
  },
  subscribe: (l: () => void): (() => void) => {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
}

export const useAim = (): Aim => useSyncExternalStore(aimStore.subscribe, aimStore.get)

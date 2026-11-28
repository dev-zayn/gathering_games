import { useSyncExternalStore } from 'react'

// What the front door opened on this phone, with no room: the duel (two
// thumbs, one screen) or the run alone. Not kept: a reload comes back to the
// front door.

export type DoorGame = 'duel' | 'solo'

let opened: DoorGame | null = null
const listeners = new Set<() => void>()

function set(next: DoorGame | null) {
  opened = next
  listeners.forEach((l) => {
    l()
  })
}

export const door = {
  open(game: DoorGame) {
    set(game)
  },
  /** Back to the front door. */
  close() {
    set(null)
  },
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

export const useDoorGame = () => useSyncExternalStore(subscribe, () => opened)

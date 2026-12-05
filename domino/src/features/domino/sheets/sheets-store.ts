import { useSyncExternalStore } from 'react'

// Which sheet this phone has open. One at a time.

export type SheetState = { kind: 'more' } | { kind: 'rules' } | { kind: 'slate' }

let state: SheetState | null = null
const listeners = new Set<() => void>()

function put(next: SheetState | null) {
  state = next
  listeners.forEach((l) => {
    l()
  })
}

export const sheets = {
  get: (): SheetState | null => state,
  open: (next: SheetState): void => {
    put(next)
  },
  close: (): void => {
    put(null)
  },
  subscribe: (l: () => void): (() => void) => {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
}

export const useSheet = (): SheetState | null => useSyncExternalStore(sheets.subscribe, sheets.get)

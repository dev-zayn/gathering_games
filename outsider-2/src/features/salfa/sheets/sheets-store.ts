import { useSyncExternalStore } from 'react'

// Which sheet this phone has open: one at a time.

export type SheetKind = 'more' | 'card' | 'thread' | 'rules'

let open: SheetKind | null = null
const listeners = new Set<() => void>()

function put(next: SheetKind | null) {
  open = next
  listeners.forEach((l) => {
    l()
  })
}

export const openSheet = (kind: SheetKind): void => {
  put(kind)
}

export const closeSheet = (): void => {
  put(null)
}

const subscribe = (l: () => void): (() => void) => {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

export const useSheet = (): SheetKind | null => useSyncExternalStore(subscribe, () => open)

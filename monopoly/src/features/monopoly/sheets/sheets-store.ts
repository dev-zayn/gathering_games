import { useSyncExternalStore } from 'react'
import type { TradeSide } from '@shared/protocol'

// Which sheet this phone has open. One at a time; a deed opened from the folder
// remembers it, and its back key returns there.

export interface TradeDraft {
  to: string
  give: TradeSide
  get: TradeSide
  /** The incoming offer this one answers: it is refused as this one goes. */
  answers?: number
}

export type SheetState =
  | { kind: 'portfolio'; who?: string }
  | { kind: 'deed'; tile: number; from?: SheetState }
  | { kind: 'trade'; draft?: TradeDraft }
  | { kind: 'log' }
  | { kind: 'more' }
  | { kind: 'rules' }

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

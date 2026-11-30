import { StorageKeys } from '@/constants/storage'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'

// This phone's small likes about the board, kept across games.

export interface Prefs {
  /** Letters and numbers on the board's edge. */
  coords: boolean
  /** The board turned from this phone's own side (a player's choice for the game). */
  turned: boolean
}

const DEFAULT: Prefs = { coords: true, turned: false }

const isPrefs = (v: unknown): v is Prefs =>
  typeof v === 'object' && v !== null && typeof (v as Prefs).coords === 'boolean' && typeof (v as Prefs).turned === 'boolean'

export const prefsStore = createPersistedStore<Prefs>(StorageKeys.prefs, DEFAULT, isPrefs)

export const usePrefs = (): Prefs => usePersisted(prefsStore)

export function patchPrefs(patch: Partial<Prefs>): void {
  prefsStore.set((p) => ({ ...p, ...patch }))
}

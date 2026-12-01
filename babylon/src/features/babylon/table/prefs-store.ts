import { StorageKeys } from '@/constants/storage'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'

/** How this phone likes the hand: sorted by rank or by suit. */
export interface Prefs {
  sort: 'rank' | 'suit'
}

const isPrefs = (v: unknown): v is Prefs =>
  typeof v === 'object' && v !== null && ((v as { sort?: unknown }).sort === 'rank' || (v as { sort?: unknown }).sort === 'suit')

export const prefsStore = createPersistedStore<Prefs>(StorageKeys.prefs, { sort: 'rank' }, isPrefs)

export const usePrefs = (): Prefs => usePersisted(prefsStore)

export function patchPrefs(patch: Partial<Prefs>): void {
  prefsStore.set({ ...prefsStore.get(), ...patch })
}

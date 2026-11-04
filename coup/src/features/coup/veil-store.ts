import { StorageKeys } from '@/constants/storage'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'

// Whether this phone draws its own cards face down until pressed: for a
// table where the others can see the screen.

export const veilStore = createPersistedStore<boolean>(StorageKeys.veiled, false, (v): v is boolean => typeof v === 'boolean')

export const useVeiled = () => usePersisted(veilStore)

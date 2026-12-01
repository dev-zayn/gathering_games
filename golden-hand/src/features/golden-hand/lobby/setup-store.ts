import { FLOOR_COUNTS, type GoldenOptions, type FloorCount } from '@shared/protocol'
import { StorageKeys } from '@/constants/storage'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'

// The last set-up picked for a room's race, kept on this phone: how many floors. Sent with the start key.

export interface Setup {
  floors: FloorCount
}

const isSetup = (v: unknown): v is Setup =>
  typeof v === 'object' && v !== null && FLOOR_COUNTS.includes((v as { floors?: unknown }).floors as FloorCount)

export const setupStore = createPersistedStore<Setup>(StorageKeys.options, { floors: 3 }, isSetup)

export const useSetup = (): Setup => usePersisted(setupStore)

export function patchSetup(patch: Partial<Setup>): void {
  setupStore.set({ ...setupStore.get(), ...patch })
}

/** The room's start options. */
export const roomOptions = (s: Setup): GoldenOptions => ({ floors: s.floors, solo: false })

import { GATE_COUNTS, type BabylonOptions, type GateCount } from '@shared/protocol'
import { StorageKeys } from '@/constants/storage'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'

// The last set-up picked for a room's race, kept on this phone: how many gates. Sent with the start key.

export interface Setup {
  gates: GateCount
}

const isSetup = (v: unknown): v is Setup =>
  typeof v === 'object' && v !== null && GATE_COUNTS.includes((v as { gates?: unknown }).gates as GateCount)

export const setupStore = createPersistedStore<Setup>(StorageKeys.options, { gates: 3 }, isSetup)

export const useSetup = (): Setup => usePersisted(setupStore)

export function patchSetup(patch: Partial<Setup>): void {
  setupStore.set({ ...setupStore.get(), ...patch })
}

/** The room's start options. */
export const roomOptions = (s: Setup): BabylonOptions => ({ gates: s.gates, solo: false })

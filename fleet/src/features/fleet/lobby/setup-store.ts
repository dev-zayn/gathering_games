import { BOT_LEVELS, type BotLevel, type FleetOptions } from '@shared/protocol'
import type { Mode } from '@shared/fleet/types'
import { StorageKeys } from '@/constants/storage'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'

// The last set-up picked, kept on this phone: the room's mode and who fires first, and
// the battle against the computer's officer and mode. Sent with the start key.

export interface Setup {
  mode: Mode
  first: FleetOptions['first']
  level: BotLevel
  soloMode: Mode
}

const DEFAULT: Setup = { mode: 'classic', first: 'random', level: 'medium', soloMode: 'classic' }

const isMode = (v: unknown): v is Mode => v === 'classic' || v === 'advanced'

const isSetup = (v: unknown): v is Setup => {
  if (typeof v !== 'object' || v === null) return false
  const o = v as Record<string, unknown>
  return isMode(o.mode) && isMode(o.soloMode) && (o.first === 'host' || o.first === 'guest' || o.first === 'random') && BOT_LEVELS.includes(o.level as BotLevel)
}

export const setupStore = createPersistedStore<Setup>(StorageKeys.options, DEFAULT, isSetup)

export const useSetup = (): Setup => usePersisted(setupStore)

export function patchSetup(patch: Partial<Setup>): void {
  setupStore.set({ ...setupStore.get(), ...patch })
}

export const roomOptions = (s: Setup): FleetOptions => ({ mode: s.mode, first: s.first, bot: null })

export const soloOptions = (s: Setup): FleetOptions => ({ mode: s.soloMode, first: 'random', bot: { level: s.level } })

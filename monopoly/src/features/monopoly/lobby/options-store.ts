import { DEFAULT_OPTIONS, type MonopolyOptions } from '@shared/protocol'
import { PLAYER_LIMITS } from '@shared/games'
import { StorageKeys } from '@/constants/storage'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'

// The last set-up picked, kept on this phone: sent with the start key.

const LIMITS: readonly number[] = [0, 30, 60, 90]

const isOptions = (v: unknown): v is MonopolyOptions => {
  if (typeof v !== 'object' || v === null) return false
  const o = v as Record<string, unknown>
  return (
    (o.rent === 'ask' || o.rent === 'auto') &&
    typeof o.limitMin === 'number' &&
    LIMITS.includes(o.limitMin) &&
    typeof o.pot === 'boolean' &&
    typeof o.goDouble === 'boolean' &&
    typeof o.quickStart === 'boolean' &&
    typeof o.bots === 'number' &&
    Number.isInteger(o.bots) &&
    o.bots >= 0 &&
    o.bots < PLAYER_LIMITS.monopoly.max
  )
}

export const optionsStore = createPersistedStore<MonopolyOptions>(StorageKeys.options, DEFAULT_OPTIONS, isOptions)

export const useOptions = () => usePersisted(optionsStore)

export const patchOptions = (patch: Partial<MonopolyOptions>) => {
  optionsStore.set((o) => ({ ...o, ...patch }))
}

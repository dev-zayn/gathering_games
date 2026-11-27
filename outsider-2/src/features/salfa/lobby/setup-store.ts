import { CATEGORY_NAMES, DEFAULT_CUSTOM } from '@shared/data/categories'
import type { SalfaOptions } from '@shared/protocol'
import { StorageKeys } from '@/constants/storage'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'

// The host's set-up, kept on this phone: what is picked at the front door is
// what this phone deals with when it hosts. Sent whole with the start key.

export const DEFAULT_SETUP: SalfaOptions = {
  enabled: [...CATEGORY_NAMES],
  custom: Object.fromEntries(Object.entries(DEFAULT_CUSTOM).map(([k, v]) => [k, [...v]])),
  mode: 'talk',
  hands: 3,
  rings: 1,
}

const isStrings = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === 'string')

const isSetup = (v: unknown): v is SalfaOptions => {
  if (typeof v !== 'object' || v === null) return false
  const o = v as Record<string, unknown>
  const custom = o.custom
  return (
    isStrings(o.enabled) &&
    typeof custom === 'object' &&
    custom !== null &&
    Object.values(custom).every(isStrings) &&
    (o.mode === 'talk' || o.mode === 'type') &&
    (o.hands === 0 || o.hands === 1 || o.hands === 3 || o.hands === 5) &&
    (o.rings === 1 || o.rings === 2)
  )
}

export const setupStore = createPersistedStore<SalfaOptions>(StorageKeys.setup, DEFAULT_SETUP, isSetup)

export const useSetup = (): SalfaOptions => usePersisted(setupStore)

export function patchSetup(patch: Partial<SalfaOptions>): void {
  setupStore.set((o) => ({ ...o, ...patch }))
}

/** A category on or off. */
export function toggleCategory(name: string): void {
  setupStore.set((o) => ({ ...o, enabled: o.enabled.includes(name) ? o.enabled.filter((c) => c !== name) : [...o.enabled, name] }))
}

/** A group's own category written (or renamed: `was` is its old name), switched on; empty lines remove it. */
export function saveCustom(name: string, lines: string[], was?: string): void {
  setupStore.set((o) => {
    const custom = { ...o.custom }
    let enabled = o.enabled.filter((c) => c !== was && c !== name)
    if (was) Reflect.deleteProperty(custom, was)
    if (lines.length > 0) {
      custom[name] = lines
      enabled = [...enabled, name]
    } else {
      Reflect.deleteProperty(custom, name)
    }
    return { ...o, custom, enabled }
  })
}

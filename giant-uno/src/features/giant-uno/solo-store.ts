import { HOUSE_RULES } from '@shared/data/deck'
import { StorageKeys } from '@/constants/storage'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'
import { SOLO_BOTS, SOLO_TARGETS, type SoloSetup } from '@/lib/solo/solo-table'

// The setup against the computer, kept on this phone for the next game.

const isSoloSetup = (v: unknown): v is SoloSetup => {
  if (typeof v !== 'object' || v === null) return false
  const o = v as Record<string, unknown>
  return (
    typeof o.bots === 'number' &&
    Number.isInteger(o.bots) &&
    o.bots >= SOLO_BOTS.min &&
    o.bots <= SOLO_BOTS.max &&
    SOLO_TARGETS.some((t) => t === o.target) &&
    typeof o.house === 'string' &&
    o.house in HOUSE_RULES
  )
}

export const soloStore = createPersistedStore<SoloSetup>(StorageKeys.soloSetup, { bots: 3, target: 0, house: 'again' }, isSoloSetup)

export const useSoloSetup = () => usePersisted(soloStore)

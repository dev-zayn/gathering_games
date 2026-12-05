import type { Level } from '@shared/domino'
import { StorageKeys } from '@/constants/storage'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'

// Matches won against the computer on this phone, at each level: the front door says so.

export type Wins = Record<Level, number>

const NONE: Wins = { easy: 0, medium: 0, hard: 0 }

const isWins = (v: unknown): v is Wins => {
  if (typeof v !== 'object' || v === null) return false
  const o = v as Record<string, unknown>
  return (['easy', 'medium', 'hard'] as const).every((k) => typeof o[k] === 'number' && Number.isInteger(o[k]) && o[k] >= 0)
}

export const winsStore = createPersistedStore<Wins>(StorageKeys.bests, NONE, isWins)

export const useWins = (): Wins => usePersisted(winsStore)

export function recordWin(level: Level): void {
  winsStore.set((w) => ({ ...w, [level]: w[level] + 1 }))
}

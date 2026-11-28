import type { SprintBest } from '@engine/games/spot-it/sprint'
import { StorageKeys } from '@/constants/storage'
import { createPersistedStore } from '@/lib/persisted-store'

// ضد الساعة's best on this phone: kept whatever the app has, under the
// platform's board when the app has one (lib/sprint-board.ts).

const isBest = (v: unknown): v is SprintBest => {
  if (typeof v !== 'object' || v === null) return false
  const best = (v as { best?: unknown }).best
  return best === null || (typeof best === 'number' && Number.isFinite(best) && best > 0)
}

export const sprintBest = createPersistedStore<SprintBest>(StorageKeys.sprintBest, { best: null }, isBest)

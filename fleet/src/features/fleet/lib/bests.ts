import { StorageKeys } from '@/constants/storage'
import { bridge, scoresOf } from '@/lib/gathering/bridge'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'

// A classic battle won against the computer: its attacks (fewer is better) become this
// phone's best when they beat it, and go to the app's `classic` board when the app has
// boards. Whatever the app cannot do is silent: the phone's own best stands.

const isBest = (v: unknown): v is number | null => v === null || (typeof v === 'number' && Number.isInteger(v) && v >= 17 && v <= 81)

export const bestStore = createPersistedStore<number | null>(StorageKeys.bests, null, isBest)

export const useBest = (): number | null => usePersisted(bestStore)

export function recordWin(attacks: number): void {
  if (!isBest(attacks)) return
  const before = bestStore.get()
  if (before === null || attacks < before) bestStore.set(attacks)
  void send(attacks)
}

async function send(attacks: number): Promise<void> {
  try {
    const api = scoresOf(await bridge())
    if (api) await api.submit({ board: 'classic', score: attacks })
  } catch {
    // No board this time: the phone's own best stands.
  }
}

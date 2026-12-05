import { StorageKeys } from '@/constants/storage'
import { bridge, scoresOf } from '@/lib/gathering/bridge'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'

// A game won against the computer on this phone: the turns it took (fewer is better)
// become this phone's best when they beat it, and go to the app's `fast` board when the
// app has boards. Whatever the app cannot do is silent: the phone's own best stands.

const isBest = (v: unknown): v is number | null => v === null || (typeof v === 'number' && Number.isInteger(v) && v >= 10 && v <= 500)

export const bestStore = createPersistedStore<number | null>(StorageKeys.bests, null, isBest)

export const useBest = (): number | null => usePersisted(bestStore)

export function recordWin(turns: number): void {
  if (!isBest(turns)) return
  const before = bestStore.get()
  if (before === null || turns < before) bestStore.set(turns)
  void send(turns)
}

async function send(turns: number): Promise<void> {
  try {
    const api = scoresOf(await bridge())
    if (api) await api.submit({ board: 'fast', score: turns })
  } catch {
    // No board this time: the phone's own best stands.
  }
}

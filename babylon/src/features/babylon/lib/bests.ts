import { StorageKeys } from '@/constants/storage'
import { bridge, scoresOf } from '@/lib/gathering/bridge'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'

// A run alone, ended (lost, or through Ishtar's gate): its reach (trials passed)
// and its biggest play become this phone's bests when they beat them, and go to
// the app's boards (`reach`, `play`) when the app has boards. Whatever the app
// cannot do is silent: the phone's own bests stand.

export interface Bests {
  reach: number
  play: number
}

const isBests = (v: unknown): v is Bests =>
  typeof v === 'object' && v !== null && typeof (v as Bests).reach === 'number' && typeof (v as Bests).play === 'number'

export const bestsStore = createPersistedStore<Bests>(StorageKeys.bests, { reach: 0, play: 0 }, isBests)

export const useBests = (): Bests => usePersisted(bestsStore)

let sent = ''

/** A run's end, once: what it beat. */
export function recordRun(key: string, reach: number, play: number): { reach: boolean; play: boolean } | null {
  if (sent === key) return null
  sent = key
  const before = bestsStore.get()
  const beat = { reach: reach > before.reach, play: play > before.play }
  bestsStore.set({ reach: Math.max(before.reach, reach), play: Math.max(before.play, play) })
  void send(reach, play)
  return beat
}

async function send(reach: number, play: number): Promise<void> {
  try {
    const api = scoresOf(await bridge())
    if (!api) return
    await api.submit({ board: 'reach', score: reach })
    if (play > 0) await api.submit({ board: 'play', score: play })
  } catch {
    // No board this time: the phone's own bests stand.
  }
}

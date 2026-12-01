import { useSyncExternalStore } from 'react'
import { StorageKeys } from '@/constants/storage'
import { bridge, scoresOf, type BoardEntry } from '@/lib/gathering/bridge'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'

// A run alone, ended (lost, or past the golden floor): its reach (tables passed)
// and its biggest play become this phone's bests when they beat them, and go to
// the app's boards (`reach`, `play`) when the app has boards; then the `reach`
// board among friends comes back to show. Whatever the app cannot do is silent:
// the phone's own bests stand.

export interface Bests {
  reach: number
  play: number
}

const isBests = (v: unknown): v is Bests =>
  typeof v === 'object' && v !== null && typeof (v as Bests).reach === 'number' && typeof (v as Bests).play === 'number'

export const bestsStore = createPersistedStore<Bests>(StorageKeys.bests, { reach: 0, play: 0 }, isBests)

export const useBests = (): Bests => usePersisted(bestsStore)

let sent = ''

/** The friends' `reach` board after the latest run's score, for that run's end; null before (or never). */
let friends: { key: string; rows: BoardEntry[] } | null = null
const listeners = new Set<() => void>()

function putFriends(next: typeof friends) {
  friends = next
  listeners.forEach((l) => {
    l()
  })
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

/** The friends' board for this run's end (`key` as `recordRun` was given it), or null. */
export function useFriends(key: string): BoardEntry[] | null {
  const f = useSyncExternalStore(subscribe, () => friends)
  return f?.key === key ? f.rows : null
}

/** A board as the app sent it, kept to the rows that read whole, best rank first. */
function rowsOf(raw: unknown): BoardEntry[] {
  const entries = (raw as { entries?: unknown } | null)?.entries
  if (!Array.isArray(entries)) return []
  return entries
    .filter((e): e is BoardEntry => {
      const r = e as Partial<BoardEntry> | null
      return typeof r?.id === 'string' && typeof r.nickname === 'string' && Number.isFinite(r.rank) && Number.isFinite(r.best)
    })
    .sort((a, b) => a.rank - b.rank)
}

/** A run's end, once: what it beat. */
export function recordRun(key: string, reach: number, play: number): { reach: boolean; play: boolean } | null {
  if (sent === key) return null
  sent = key
  const before = bestsStore.get()
  const beat = { reach: reach > before.reach, play: play > before.play }
  bestsStore.set({ reach: Math.max(before.reach, reach), play: Math.max(before.play, play) })
  void send(key, reach, play)
  return beat
}

async function send(key: string, reach: number, play: number): Promise<void> {
  try {
    const api = scoresOf(await bridge())
    if (!api) return
    await api.submit({ board: 'reach', score: reach })
    if (play > 0) await api.submit({ board: 'play', score: play })
    putFriends({ key, rows: rowsOf(await api.board('reach')) })
  } catch {
    // No board this time: the phone's own bests stand.
  }
}

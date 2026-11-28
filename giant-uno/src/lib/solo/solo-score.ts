import { useSyncExternalStore } from 'react'
import type { UnoView } from '@shared/protocol'
import { StorageKeys } from '@/constants/storage'
import { bridge, scoresOf, type BoardEntry } from '@/lib/gathering/bridge'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'
import { BOARD, BOARD_MAX, BOARD_MIN, boardRows, wonPoints } from './board'

// A hand won against the computer: its points become this phone's best when
// they beat it, and, in an app that has boards (`gathering.scores`), a score
// on the `points` board, then the friends' board to show. Whatever the app
// cannot do (no boards yet, offline, too many) is silent: the phone's own
// best stands and nothing waits on it.

const isBest = (v: unknown): v is number | null =>
  v === null || (typeof v === 'number' && Number.isInteger(v) && v >= BOARD_MIN && v <= BOARD_MAX)

/** This phone's best hand against the computer; null before the first win. */
export const bestStore = createPersistedStore<number | null>(StorageKeys.soloBest, null, isBest)

export const useSoloBest = () => usePersisted(bestStore)

/** The hand just won, as the screens show it. */
export interface HandScore {
  /** Which game against the computer, and which hand of it. */
  game: number
  hand: number
  points: number
  /** The best after this hand: the account's once the app has answered, else this phone's. */
  best: number
  newBest: boolean
  /** The friends' board, once it has come; null before (or never, without boards). */
  board: BoardEntry[] | null
}

let latest: HandScore | null = null
const listeners = new Set<() => void>()

function put(next: HandScore | null) {
  latest = next
  listeners.forEach((l) => {
    l()
  })
}

const isLatest = (game: number, hand: number) => latest?.game === game && latest.hand === hand

/** A new game: last game's hand is no longer the one to show. */
export function clearHandScore(): void {
  put(null)
}

/** A hand is over: a won one counts, a lost one sends nothing. */
export function recordHand(game: number, view: UnoView): void {
  const points = wonPoints(view)
  if (points === null) return
  const before = bestStore.get()
  const newBest = before === null || points > before
  const best = newBest ? points : before
  bestStore.set(best)
  put({ game, hand: view.handNo, points, best, newBest, board: null })
  void send(game, view.handNo, points)
}

async function send(game: number, hand: number, points: number): Promise<void> {
  try {
    const api = scoresOf(await bridge())
    if (!api) return
    const sent = await api.submit({ board: BOARD, score: points })
    if (latest && isLatest(game, hand) && Number.isFinite(sent.best)) put({ ...latest, best: sent.best, newBest: sent.newBest })
    const board = await api.board(BOARD)
    if (latest && isLatest(game, hand)) put({ ...latest, board: boardRows(board) })
  } catch {
    // No board this time: the phone's own best stands.
  }
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

export function useHandScore(): HandScore | null {
  return useSyncExternalStore(subscribe, () => latest)
}

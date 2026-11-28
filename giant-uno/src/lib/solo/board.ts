// The `points` board (the manifest's `scores.boards`, gathering/docs/SCORES.md):
// a hand won against the computer scores what the others were left holding,
// the box's count. Pure, so the tests read it as the screens do.

import { DECK_POINTS } from '@shared/data/deck'
import type { UnoView } from '@shared/protocol'
import type { BoardEntry } from '@/lib/gathering/bridge'

export const BOARD = 'points'

/** The board's bounds, as the manifest declares them: never a score outside. */
export const BOARD_MIN = 0
export const BOARD_MAX = DECK_POINTS

/** A hand the player won: its points. Null for a hand lost, or a count off the board. */
export function wonPoints(view: UnoView): number | null {
  const result = view.result
  if (!result?.you) return null
  const points = result.points
  return Number.isInteger(points) && points >= BOARD_MIN && points <= BOARD_MAX ? points : null
}

/** A friends' board as the app sent it, kept to the rows that read whole, best rank first. */
export function boardRows(raw: unknown): BoardEntry[] {
  const entries = (raw as { entries?: unknown } | null)?.entries
  if (!Array.isArray(entries)) return []
  return entries
    .filter((e): e is BoardEntry => {
      const r = e as Partial<BoardEntry> | null
      return typeof r?.id === 'string' && typeof r.nickname === 'string' && Number.isFinite(r.rank) && Number.isFinite(r.best)
    })
    .sort((a, b) => a.rank - b.rank)
}

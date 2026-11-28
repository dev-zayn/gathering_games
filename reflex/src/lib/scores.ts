import { scoresApi, type ScoreBoard, type ScoresApi } from '@/lib/gathering/bridge'
import { submitHiScore } from '@/lib/hi-scores'
import { SOLO_HI } from '@/lib/solo-run'

// A run's score, kept (gathering/docs/SCORES.md): on this phone always (the
// «HI»), and on گعدة's board when the app has boards, which answers the
// player's friends ranked beside them. The run's screen never waits on the
// board: it shows when it arrives, and a refusal, an app from before scores
// or a plain browser simply shows none.

/**
 * The manifest's one board (`public/.well-known/gathering-game.json`,
 * `scores.boards`), its bounds in step with it: the platform refuses a score
 * outside them, so such a run is kept on this phone only. A counted time is
 * at least `MIN_MS` (100), so an average is too; one over 3 s is not a
 * reaction.
 */
export const REACTION = { board: 'reaction', min: 100, max: 3000 } as const

/** How many lines of the friends' board show (the player's own is added when lower). */
export const BOARD_LINES = 5

export interface FriendRow {
  id: string
  nickname: string
  rank: number
  /** Their best average, in whole milliseconds. */
  best: number
  you: boolean
}

/** A score the board takes: a whole number of milliseconds within its bounds. */
export const fitsBoard = (score: number): boolean =>
  Number.isInteger(score) && score >= REACTION.min && score <= REACTION.max

/**
 * The board's lines to show, best first: the top `BOARD_LINES`, and the
 * player's own after them when it is lower. Null when nobody but the player
 * has a score: then there is nothing to compare.
 */
export function friendRows(board: ScoreBoard): FriendRow[] | null {
  const entries = Array.isArray(board.entries) ? board.entries : []
  if (!entries.some((e) => !e.you)) return null
  const ranked = [...entries].sort((a, b) => a.rank - b.rank)
  const rows = ranked.slice(0, BOARD_LINES)
  const you = ranked.find((e) => e.you)
  if (you && !rows.includes(you)) rows.push(you)
  return rows.map((e) => ({ id: e.id, nickname: e.nickname, rank: e.rank, best: Math.round(e.best), you: e.you }))
}

/**
 * `score` onto the board when it fits (a refusal is let go: the board is
 * read either way), then the friends' board. Null without `api`, or when the
 * board could not be read. Never rejects.
 */
export async function sendToBoard(score: number, api: ScoresApi | undefined): Promise<FriendRow[] | null> {
  if (!api) return null
  try {
    if (fitsBoard(score)) await api.submit({ board: REACTION.board, score }).catch(() => undefined)
    return friendRows(await api.board(REACTION.board))
  } catch {
    return null
  }
}

/**
 * A run's average, kept: this phone's «HI» at once, then گعدة's board when
 * the app has one. Resolves the friends' board, or null; never rejects.
 */
export function keepScore(averageMs: number): Promise<FriendRow[] | null> {
  submitHiScore(SOLO_HI, averageMs, 'lower')
  return scoresApi().then((api) => sendToBoard(averageMs, api))
}

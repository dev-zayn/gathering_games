import { SPRINT_BOARD, inBounds } from '@engine/games/spot-it/sprint'
import { bridge, scoresOf } from '@/lib/gathering/bridge'

// ضد الساعة on the platform's board (gathering/docs/SCORES.md): a finished
// run's time sent to `sprint`, then the friends' board read back. Nothing
// here is waited on or shown when it fails: the end screen has the phone's
// own best already, and the friends' board appears only when it arrives.

export interface BoardRow {
  id: string
  name: string
  rank: number
  best: number
  you: boolean
}

/** Rows the end screen lists before it stops (the player's row comes after them when further down). */
const SHORT = 5

const num = (v: unknown): number => (typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : Number.NaN)

/**
 * The friends' board as the end screen lists it: by rank, the first few,
 * and the player under them when further down. Null when nobody but the
 * player is on it, or when it is not a board. Lines not shaped like one
 * are left out.
 */
export function shortBoard(raw: unknown, limit = SHORT): BoardRow[] | null {
  const entries = typeof raw === 'object' && raw !== null ? (raw as { entries?: unknown }).entries : undefined
  if (!Array.isArray(entries)) return null
  const rows: BoardRow[] = []
  for (const e of entries as unknown[]) {
    if (typeof e !== 'object' || e === null) continue
    const r = e as Record<string, unknown>
    const rank = num(r.rank)
    const best = num(r.best)
    if (typeof r.id !== 'string' || typeof r.nickname !== 'string' || !Number.isFinite(rank) || !Number.isFinite(best)) continue
    rows.push({ id: r.id, name: r.nickname, rank, best, you: r.you === true })
  }
  if (!rows.some((r) => !r.you)) return null
  rows.sort((a, b) => a.rank - b.rank)
  const top = rows.slice(0, limit)
  const you = rows.find((r) => r.you)
  return you && !top.includes(you) ? [...top, you] : top
}

/**
 * A finished run's time to the board, then the friends' board to show;
 * null whenever there is none (no `gathering.scores`, a refusal, no friends
 * on it). Never rejects.
 */
export async function sendSprint(time: number): Promise<BoardRow[] | null> {
  const scores = scoresOf(await bridge())
  if (!scores) return null
  // The platform refuses a time outside the manifest's bounds: one is never sent.
  if (inBounds(time)) {
    try {
      await scores.submit({ board: SPRINT_BOARD.id, score: time })
    } catch {
      // Refused or offline: the phone keeps its best, and the board still shows.
    }
  }
  try {
    return shortBoard(await scores.board(SPRINT_BOARD.id))
  } catch {
    return null
  }
}

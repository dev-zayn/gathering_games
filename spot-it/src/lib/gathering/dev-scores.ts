// The `?dev` stand-in's solo boards (gathering/docs/SCORES.md, "The
// bridge"): this tab's bests in memory, gone on a reload, ranked with a few
// made-up friends and answered a beat late, as over the network. This
// game's one board is a time, so the lowest is best.

import type { BoardEntry, ScoresApi } from './bridge'

const FRIENDS: readonly Omit<BoardEntry, 'rank' | 'you'>[] = [
  { id: 'dev_friend_1', nickname: 'أبو حيدر', avatarUrl: null, best: 24_300, plays: 14 },
  { id: 'dev_friend_2', nickname: 'زهراء', avatarUrl: null, best: 31_850, plays: 6 },
  { id: 'dev_friend_3', nickname: 'مصطفى', avatarUrl: null, best: 47_100, plays: 2 },
]

const LAG_MS = 600

const later = <T>(value: T): Promise<T> =>
  new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(value)
    }, LAG_MS)
  })

export function devScores(id: string, nickname: string): ScoresApi {
  const mine = new Map<string, { best: number; plays: number }>()
  return {
    submit({ board, score }) {
      if (!board || !Number.isFinite(score)) return Promise.reject(new Error('invalid_fields'))
      const had = mine.get(board)
      const newBest = had === undefined || score < had.best
      const row = { best: Math.min(score, had?.best ?? score), plays: (had?.plays ?? 0) + 1 }
      mine.set(board, row)
      return later({ board, score, best: row.best, newBest, plays: row.plays })
    },
    board(board) {
      const you = mine.get(board)
      const rows = [
        ...FRIENDS.map((f) => ({ ...f, you: false })),
        ...(you ? [{ id, nickname, avatarUrl: null, ...you, you: true }] : []),
      ].sort((a, b) => a.best - b.best)
      const entries = rows.map((r) => ({ ...r, rank: 1 + rows.filter((o) => o.best < r.best).length }))
      return later({ board, order: 'low' as const, entries })
    },
  }
}

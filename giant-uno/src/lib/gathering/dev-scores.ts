// `gathering.scores` in the `?dev` stand-in (dev-bridge.ts): bests kept in
// memory for this tab, and a friends' board of a few made-up friends with
// this tab's player among them. Ranked as the platform ranks (SCORES.md):
// highest first here, equal bests share a rank.

import type { BoardEntry, ScoresApi } from './bridge'

const FRIENDS: readonly Omit<BoardEntry, 'rank' | 'you'>[] = [
  { id: 'dev_friend_1', nickname: 'حيدر', avatarUrl: null, best: 312, plays: 9 },
  { id: 'dev_friend_2', nickname: 'نبأ', avatarUrl: null, best: 187, plays: 4 },
  { id: 'dev_friend_3', nickname: 'أبو مريم', avatarUrl: null, best: 96, plays: 2 },
]

export function devScores(me: { id: string; name: string }): ScoresApi {
  const bests = new Map<string, { best: number; plays: number }>()
  return {
    submit({ board, score }) {
      if (!board || !Number.isFinite(score) || score < 0) return Promise.reject(new Error('invalid_fields'))
      const was = bests.get(board)
      const newBest = !was || score > was.best
      const row = { best: newBest ? score : was.best, plays: (was?.plays ?? 0) + 1 }
      bests.set(board, row)
      return Promise.resolve({ board, score, best: row.best, newBest, plays: row.plays })
    },
    board(board) {
      const mine = bests.get(board)
      const rows = [
        ...FRIENDS.map((f) => ({ ...f, you: false })),
        ...(mine ? [{ id: me.id, nickname: me.name, avatarUrl: null, best: mine.best, plays: mine.plays, you: true }] : []),
      ].sort((a, b) => b.best - a.best)
      const entries = rows.map((r) => ({ ...r, rank: 1 + rows.filter((o) => o.best > r.best).length }))
      return Promise.resolve({ board, order: 'high', entries })
    },
  }
}

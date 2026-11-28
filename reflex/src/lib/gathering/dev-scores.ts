// The `?dev` stand-in for گعدة's boards (gathering/docs/SCORES.md, "The
// bridge"): this tab's bests in memory (a reload forgets them), and every
// board answered with three made-up friends beside the player, after a beat,
// as over the network. Never used inside the app.

import type { BoardEntry, ScoreBoard, ScoreSent, ScoresApi } from './bridge'

/** This game's boards, as its manifest declares them. */
const BOARDS: Readonly<Record<string, 'high' | 'low'>> = { reaction: 'low' }

const FRIENDS = [
  { id: 'dev_zahraa', nickname: 'زهراء', best: 214, plays: 9 },
  { id: 'dev_haider', nickname: 'حيدر', best: 251, plays: 4 },
  { id: 'dev_mustafa', nickname: 'مصطفى', best: 298, plays: 12 },
]

const LATENCY_MS = 600

function later<T>(value: T): Promise<T> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(value)
    }, LATENCY_MS)
  })
}

export function devScores(me: { id: string; nickname: string }): ScoresApi {
  const bests = new Map<string, { best: number; plays: number }>()

  return {
    submit({ board, score }) {
      const order = BOARDS[board]
      if (!order || !Number.isFinite(score)) return Promise.reject(new Error('invalid_fields'))
      const was = bests.get(board)
      const newBest = was === undefined || (order === 'low' ? score < was.best : score > was.best)
      const mine = { best: was === undefined || newBest ? score : was.best, plays: (was?.plays ?? 0) + 1 }
      bests.set(board, mine)
      return later<ScoreSent>({ board, score, best: mine.best, newBest, plays: mine.plays })
    },
    board(board) {
      const order = BOARDS[board]
      if (!order) return Promise.reject(new Error('not_found'))
      const mine = bests.get(board)
      const lines = [
        ...FRIENDS.map((f) => ({ ...f, you: false })),
        ...(mine ? [{ id: me.id, nickname: me.nickname, ...mine, you: true }] : []),
      ]
      const ahead = (a: number, b: number) => (order === 'low' ? a < b : a > b)
      const entries: BoardEntry[] = lines
        .map((e) => ({ ...e, avatarUrl: null, rank: 1 + lines.filter((o) => ahead(o.best, e.best)).length }))
        .sort((a, b) => a.rank - b.rank)
      return later<ScoreBoard>({ board, order, entries })
    },
  }
}

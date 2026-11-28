import { shuffle } from '../../../shared/random'
import { symbolsOf } from './deck'
import { ALL_CARDS, FREEZE_MS } from './rules'

// ضد الساعة: لگطها for one player on their own phone, no room and no relay.
// The player holds one card and the pile shows the next; the symbol the
// two share (tapped on either card) takes the pile's card into the hand and
// turns up the one after. Twenty to clear, against the clock. A wrong tap
// freezes the player as the room does (FREEZE_MS), and the clock keeps
// running. Pure: the caller hands in the time.

/** Cards to clear: the pile's, after the one dealt into the hand. */
export const SPRINT_CARDS = 20

/**
 * The platform's board for a run's time, in step with the manifest's
 * `scores.boards` (docs SCORES.md): the lowest wins. 400 ms a card is past
 * anyone's eye; past fifteen minutes the phone was left on the table. A time
 * outside them is kept on the phone but never sent: the platform refuses it.
 */
export const SPRINT_BOARD = { id: 'sprint', order: 'low', min: 8_000, max: 900_000 } as const

export interface Sprint {
  /** Lays the symbols out on the cards: a new look each run. */
  seed: number
  /** The deal: the hand's first card, then the pile in the order it turns up. */
  cards: number[]
  /** Cards taken so far: the hand holds `cards[taken]`, the pile shows `cards[taken + 1]`. */
  taken: number
  /** The clock starts: the countdown's end (epoch ms). */
  go: number
  frozenUntil: number
  misses: number
  /** The latest catch's symbol. */
  last: number | null
  /** When the twentieth card was taken. */
  doneAt: number | null
}

export type SprintOutcome = 'caught' | 'missed' | 'ignored'

/** The phone's own best: the lowest time, null before a first run. */
export interface SprintBest {
  best: number | null
}

/** A fresh run, face down until `go`: a new shuffle of the whole deck, its first 21 cards dealt. */
export function newSprint(go: number, deck: readonly number[] = shuffle(ALL_CARDS), seed = Math.floor(Math.random() * 2 ** 31)): Sprint {
  if (deck.length < SPRINT_CARDS + 1) throw new Error('newSprint() needs 21 cards')
  return { seed, cards: deck.slice(0, SPRINT_CARDS + 1), taken: 0, go, frozenUntil: 0, misses: 0, last: null, doneAt: null }
}

/** The card in the hand. */
export const heldOf = (s: Sprint): number => s.cards[s.taken] ?? -1

/** The pile's face-up card; null once the twenty are taken. */
export const nextOf = (s: Sprint): number | null => (s.taken < SPRINT_CARDS ? (s.cards[s.taken + 1] ?? null) : null)

/** A tap on `symbol` at `now`: the shared one takes the pile's card; any other freezes. Ignored before `go`, while frozen and once done. */
export function tapSprint(s: Sprint, symbol: number, now: number): { run: Sprint; outcome: SprintOutcome } {
  const next = nextOf(s)
  if (s.doneAt !== null || next === null || now < s.go || now < s.frozenUntil) return { run: s, outcome: 'ignored' }
  if (!symbolsOf(heldOf(s)).includes(symbol) || !symbolsOf(next).includes(symbol)) {
    return { run: { ...s, frozenUntil: now + FREEZE_MS, misses: s.misses + 1 }, outcome: 'missed' }
  }
  const taken = s.taken + 1
  return { run: { ...s, taken, last: symbol, doneAt: taken >= SPRINT_CARDS ? now : null }, outcome: 'caught' }
}

/** The clock at `now`: 0 until `go`, still once done. */
export const elapsedOf = (s: Pick<Sprint, 'go' | 'doneAt'>, now: number): number => Math.max(0, (s.doneAt ?? now) - s.go)

/** The run's score: ms from `go` to the twentieth card, freezes included; null until it is done. */
export const timeOf = (s: Sprint): number | null => (s.doneAt === null ? null : elapsedOf(s, s.doneAt))

/** A time the platform's board takes. */
export const inBounds = (time: number): boolean => Number.isInteger(time) && time >= SPRINT_BOARD.min && time <= SPRINT_BOARD.max

/** A finished run against the phone's best: a record when it is the first or strictly faster. */
export function recordRun(prev: SprintBest, time: number): { best: SprintBest; newBest: boolean } {
  // A clock set back mid-run is no record.
  if (!Number.isFinite(time) || time <= 0) return { best: prev, newBest: false }
  const newBest = prev.best === null || time < prev.best
  return { best: newBest ? { best: time } : prev, newBest }
}

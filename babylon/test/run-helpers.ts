// Shared by the run's tests: cards by hand, a run set at a trial with a chosen
// hand and seals, and `step` (a move that must be allowed).

import { act, newRun } from '../shared/run'
import type { ActResult, Card, Finish, KeeperId, Rank, Run, RunEvent, SealId, Suit } from '../shared/run'

export const card = (id: number, rank: Rank, suit: Suit, finish: Finish | null = null): Card => ({ id, rank, suit, finish })

/** The move's result, which must not be a refusal. */
export function ok(r: ActResult): { run: Run; events: RunEvent[] } {
  if ('error' in r) throw new Error(`refused: ${r.error}`)
  return r
}

export const step = (run: Run, action: unknown): { run: Run; events: RunEvent[] } => ok(act(run, action))

/** The refusal's words (the move must be refused). */
export function refusal(r: ActResult): string {
  if (!('error' in r)) throw new Error('allowed')
  return r.error
}

export interface TrialSetup {
  /** The draw pile, top first. */
  draw?: Card[]
  seals?: SealId[]
  /** A keeper's trial at gate 1 with this keeper. */
  keeper?: KeeperId
  silver?: number
  plays?: number
  discards?: number
  played?: number
  target?: number
}

/**
 * A run in the middle of a trial holding exactly these cards (the deck is the
 * hand and the draw pile), seals given uids 1, 2, 3… in order.
 */
export function trialRun(hand: Card[], o: TrialSetup = {}): Run {
  const run = newRun({ seed: 7 })
  const draw = o.draw ?? []
  run.stage = 'trial'
  run.deck = [...hand, ...draw]
  run.hand = hand.map((c) => c.id)
  run.draw = draw.map((c) => c.id)
  run.gift = null
  run.seals = (o.seals ?? []).map((id, i) => ({ uid: i + 1, id, grow: 0 }))
  run.nextUid = run.seals.length + 1
  run.nextCardId = Math.max(52, ...run.deck.map((c) => c.id)) + 1
  run.silver = o.silver ?? 0
  run.plays = o.plays ?? 4
  run.discards = o.discards ?? 3
  run.played = o.played ?? 0
  run.target = o.target ?? 1_000_000
  if (o.keeper) {
    run.keepers[0] = o.keeper
    run.trial = 2
  }
  return run
}

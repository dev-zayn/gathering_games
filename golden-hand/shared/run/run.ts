// A run from its first map to its end: `newRun` deals the road, `act` takes one
// untrusted move and returns the next run and what happened, or a refusal.
// The run given is never changed: each move works on a copy.

import { startingDeck } from './data/cards'
import { DEALER_IDS } from './data/dealers'
import { LAST_FLOOR } from './data/floors'
import { ERRORS, parseAction } from './parse'
import { shuffleSeeded } from './rng'
import { buy, collect, endless, enterMap, leave, reroll, skip } from './road'
import { discard, fight, order, play } from './trial'
import { HAND_TYPES } from './types'
import type { ActResult, HandType, Run, RunAction, RunEvent } from './types'
import { arrange, castItem, sell } from './holdings'

const perHand = (n: number): Record<HandType, number> =>
  Object.fromEntries(HAND_TYPES.map((h) => [h, n])) as Record<HandType, number>

/**
 * A new run at its first map: floor 1's first guard, 4 money, every hand at
 * level 1, the 52 cards, eight different dealers drawn, the first gift shown.
 */
export function newRun({ seed, floors = LAST_FLOOR }: { seed: number; floors?: number }): Run {
  const run: Run = {
    seed,
    floors: Math.max(1, Math.floor(floors)),
    floor: 1,
    trial: 0,
    stage: 'map',
    deck: startingDeck(),
    draw: [],
    hand: [],
    spent: [],
    total: 0,
    target: 0,
    handSize: 8,
    plays: 0,
    discards: 0,
    played: 0,
    money: 4,
    charms: [],
    items: [],
    levels: perHand(1),
    dealers: shuffleSeeded(DEALER_IDS, seed, 'dealers').slice(0, LAST_FLOOR),
    silencedSuit: null,
    asleep: null,
    gift: null,
    shop: null,
    rewards: null,
    nextUid: 1,
    nextCardId: 53,
    luck: 0,
    dealersBeaten: 0,
    stats: { points: 0, bestPlay: 0, cleared: 0, hands: perHand(0) },
  }
  enterMap(run)
  return run
}

function apply(run: Run, a: RunAction, events: RunEvent[]): string | null {
  switch (a.type) {
    case 'fight':
      return fight(run, events)
    case 'skip':
      return skip(run, events)
    case 'play':
      return play(run, a.cards, events)
    case 'discard':
      return discard(run, a.cards, events)
    case 'order':
      return order(run, a.hand)
    case 'arrange':
      return arrange(run, a.charms)
    case 'use':
      return castItem(run, a.item, a.cards, events)
    case 'sell':
      return sell(run, a.uid, events)
    case 'buy':
      return buy(run, a.stall, events)
    case 'reroll':
      return reroll(run, events)
    case 'collect':
      return collect(run, events)
    case 'leave':
      return leave(run)
    case 'endless':
      return endless(run)
  }
}

/**
 * One move. `action` is untrusted JSON; a refused move returns `{ error }` and
 * changes nothing. Otherwise the next run and the events in the order they
 * happened (a play: play, grow, draw, blown, then cleared or lost).
 *
 * `endless` is allowed on any won run: a room's table refuses it before here.
 */
export function act(run: Run, action: unknown): ActResult {
  const a = parseAction(action)
  if (a === null) return { error: ERRORS.nothing }
  const next = structuredClone(run)
  const events: RunEvent[] = []
  const error = apply(next, a, events)
  return error === null ? { run: next, events } : { error }
}

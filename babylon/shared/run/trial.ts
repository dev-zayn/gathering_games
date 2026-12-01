// A trial: dealing it, playing, throwing, ordering the hand, and how it ends
// (beaten with its rewards, or lost). RULES.md, "A trial" and "Beaten". Each
// move works on the run `act` already copied; it returns an error or null.

import { TRIAL_REWARDS } from './data/gates'
import { awakeSeals, curseOf, hasAwake, keeperOf, setupOf } from './derived'
import { ERRORS, isPermutation } from './parse'
import { pickFrom, rollInt, shuffleSeeded, streamOf } from './rng'
import { scorePlay } from './score'
import { SUITS } from './types'
import type { Run, RunEvent, SealId } from './types'

/** Draws to the hand size from the top of the pile; a `draw` event when a card came. */
function refill(run: Run, events: RunEvent[]): void {
  const want = run.handSize - run.hand.length
  if (want <= 0) return
  const cards = run.draw.splice(0, want)
  if (cards.length === 0) return
  run.hand.push(...cards)
  events.push({ k: 'draw', cards })
}

/** Moves cards from the hand to the spent pile. */
function spend(run: Run, cards: readonly number[]): void {
  run.hand = run.hand.filter((id) => !cards.includes(id))
  run.spent.push(...cards)
}

/** Grows every awake seal of a kind by `by`, a `grow` event each. */
function grow(run: Run, id: SealId, by: number, events: RunEvent[]): void {
  for (const s of awakeSeals(run)) {
    if (s.id !== id) continue
    s.grow += by
    events.push({ k: 'grow', seal: s.uid, grow: s.grow })
  }
}

function lose(run: Run, events: RunEvent[]): void {
  run.stage = 'lost'
  events.push({ k: 'lost' })
}

/** An empty hand with nothing to draw can never reach the target. */
function loseIfEmpty(run: Run, events: RunEvent[]): void {
  if (run.stage === 'trial' && run.hand.length === 0 && run.total < run.target) lose(run, events)
}

function clear(run: Run, events: RunEvent[]): void {
  const trial = TRIAL_REWARDS[run.trial]
  const plays = run.plays
  const interest = Math.min(4, Math.floor(run.silver / 5))
  const seals = hasAwake(run, 'merchant') ? 4 : 0
  const rewards = { trial, plays, interest, seals, total: trial + plays + interest + seals }
  run.rewards = rewards
  run.stage = 'cashout'
  run.stats.cleared += 1
  events.push({ k: 'cleared', rewards })
  if (run.trial === 2) {
    run.keepersBeaten += 1
    grow(run, 'gilgamesh', 0.5, events)
  }
}

/** Checks a play's or a throw's cards: 1–5, none twice, all in the hand. */
function checkCards(run: Run, cards: readonly number[]): string | null {
  if (cards.length < 1 || cards.length > 5 || new Set(cards).size !== cards.length) return ERRORS.pick
  if (!cards.every((id) => run.hand.includes(id))) return ERRORS.notInHand
  return null
}

export function fight(run: Run, events: RunEvent[]): string | null {
  if (run.stage !== 'map') return ERRORS.stage
  const keeper = run.trial === 2 ? keeperOf(run) : null
  const curse = streamOf(run.seed, 'curse', run.gate)
  run.asleep = keeper === 'lamashtu' && run.seals.length > 0 ? pickFrom(curse, run.seals).uid : null
  run.silencedSuit = keeper === 'lion' ? pickFrom(curse, SUITS) : null
  const s = setupOf(run, run.asleep)
  run.handSize = s.handSize
  run.plays = s.plays
  run.discards = s.discards
  run.total = 0
  run.played = 0
  run.spent = []
  run.gift = null
  run.stage = 'trial'
  run.draw = shuffleSeeded(
    run.deck.map((c) => c.id),
    run.seed,
    'deck',
    run.gate,
    run.trial,
  )
  run.hand = run.draw.splice(0, run.handSize)
  events.push({ k: 'deal', cards: [...run.hand] })
  loseIfEmpty(run, events)
  return null
}

export function play(run: Run, cards: number[], events: RunEvent[]): string | null {
  if (run.stage !== 'trial') return ERRORS.stage
  const bad = checkCards(run, cards)
  if (bad !== null) return bad
  if (curseOf(run) === 'ereshkigal' && cards.length !== Math.min(5, run.hand.length)) return ERRORS.five

  const result = scorePlay(run, cards)
  run.luck += result.luckUsed
  run.silver += result.silver
  run.total += result.score
  run.plays -= 1
  run.played += 1
  spend(run, cards)
  run.stats.points += result.score
  run.stats.bestPlay = Math.max(run.stats.bestPlay, result.score)
  run.stats.hands[result.hand] += 1
  events.push({
    k: 'play',
    cards: [...cards],
    hand: result.hand,
    level: result.level,
    scoring: result.scoring,
    steps: result.steps,
    points: result.points,
    mult: result.mult,
    score: result.score,
    total: run.total,
  })
  // The palm grew before it spoke (the score above already counted it).
  if (cards.length === 5) grow(run, 'palm', 1, events)
  refill(run, events)

  if (curseOf(run) === 'pazuzu' && run.hand.length > 0) {
    const at = rollInt(run.hand.length, run.seed, 'luck', run.luck)
    run.luck += 1
    const blown = run.hand.splice(at, 1)
    run.spent.push(...blown)
    events.push({ k: 'blown', cards: blown })
  }

  if (run.total >= run.target) clear(run, events)
  else if (run.plays <= 0) lose(run, events)
  else loseIfEmpty(run, events)
  return null
}

export function discard(run: Run, cards: number[], events: RunEvent[]): string | null {
  if (run.stage !== 'trial') return ERRORS.stage
  if (run.discards <= 0) return ERRORS.noDiscards
  const bad = checkCards(run, cards)
  if (bad !== null) return bad

  run.discards -= 1
  spend(run, cards)
  const silver = awakeSeals(run).filter((s) => s.id === 'caravan').length
  run.silver += silver
  events.push(silver > 0 ? { k: 'discard', cards: [...cards], silver } : { k: 'discard', cards: [...cards] })
  grow(run, 'bricks', 3 * cards.length, events)
  refill(run, events)
  loseIfEmpty(run, events)
  return null
}

export function order(run: Run, hand: number[]): string | null {
  if (run.stage !== 'trial') return ERRORS.stage
  if (!isPermutation(run.hand, hand)) return ERRORS.nothing
  run.hand = [...hand]
  return null
}

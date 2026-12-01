// Scoring a play, beat by beat: the hand's base, each scoring card (its value,
// its finish, the seals that answer it; the echo's second time), then the
// seals that answer the hand. RULES.md, "Scoring a play". Pure: the run is
// read, never changed; `act` applies what comes back.

import { cardValue } from './data/cards'
import { handBase } from './data/hands'
import { awakeSeals, cardOf, curseOf, isSilenced } from './derived'
import { contains, evaluate } from './hands'
import { rollInt } from './rng'
import type { Card, Delta, Finish, HandType, OwnedSeal, Run, ScoreStep, SealId, Suit } from './types'

export interface PlayScore {
  hand: HandType
  /** The level the hand counted at (1 under Nergal). */
  level: number
  /** The cards that count, in the order played. */
  scoring: number[]
  steps: ScoreStep[]
  points: number
  mult: number
  /** floor(points × mult). */
  score: number
  /** Chance rolls made (the knuckles): the run's `luck` moves on by this. */
  luckUsed: number
  /** Silver the golden cards paid. */
  silver: number
}

const FINISH: Readonly<Record<Finish, Delta>> = {
  glazed: { mult: 4 },
  inscribed: { points: 35 },
  golden: { silver: 2 },
}

const SUIT_SEALS: Partial<Record<SealId, Suit>> = { ishtar: 'star', shamash: 'sun', sin: 'moon', marduk: 'spade' }

/** What a seal adds when this card scores, or null if it does not answer it. */
function cardSeal(id: SealId, card: Card): Delta | null {
  if (SUIT_SEALS[id] !== undefined) return SUIT_SEALS[id] === card.suit ? { points: 12, mult: 2 } : null
  if (id === 'pebbles') return card.rank <= 5 ? { mult: 4 } : null
  if (id === 'priestess') return card.rank >= 11 && card.rank <= 13 ? { points: 25 } : null
  if (id === 'nebuchadnezzar') return card.rank === 12 || card.rank === 13 ? { times: 1.5 } : null
  return null
}

/** The running count of a play. */
interface Tally {
  points: number
  mult: number
  silver: number
  luck: number
  steps: ScoreStep[]
}

function add(t: Tally, d: Delta): void {
  t.points += d.points ?? 0
  t.mult += d.mult ?? 0
  if (d.times !== undefined) t.mult *= d.times
  t.silver += d.silver ?? 0
}

/** One card scoring: its value, its finish, the seals that answer it. */
function scoreCard(t: Tally, card: Card, seals: readonly OwnedSeal[], again: boolean): void {
  const value = { points: cardValue(card) }
  add(t, value)
  t.steps.push(
    again
      ? { k: 'card', card: card.id, again: true, add: value, points: t.points, mult: t.mult }
      : { k: 'card', card: card.id, add: value, points: t.points, mult: t.mult },
  )
  if (card.finish !== null) {
    const d = { ...FINISH[card.finish] }
    add(t, d)
    t.steps.push({ k: 'finish', card: card.id, finish: card.finish, add: d, points: t.points, mult: t.mult })
  }
  for (const s of seals) {
    const d = cardSeal(s.id, card)
    if (d === null) continue
    add(t, d)
    t.steps.push({ k: 'seal', seal: s.uid, card: card.id, add: d, points: t.points, mult: t.mult })
  }
}

/** What the play looks like to the hand seals. */
interface PlayView {
  run: Run
  played: number
  shapes: Set<HandType>
  /** The scoring cards that are not silenced. */
  counted: Card[]
  allScore: boolean
}

/** What a seal adds to the hand, or null if it does not speak. */
function handSeal(s: OwnedSeal, v: PlayView, t: Tally): Delta | null {
  const { run, shapes } = v
  switch (s.id) {
    case 'scribe':
      return { mult: 4 }
    case 'farmer':
      return { points: 50 }
    case 'enkidu':
      return shapes.has('pair') ? { mult: 8 } : null
    case 'rivers':
      return shapes.has('twoPair') ? { points: 60, mult: 6 } : null
    case 'bricks':
      return s.grow > 0 ? { points: s.grow } : null
    case 'dawn':
      return run.played === 0 ? { mult: 12 } : null
    case 'silent': {
      const left = run.hand.length - v.played
      return left > 0 ? { mult: 2 * left } : null
    }
    case 'trio':
      return shapes.has('three') ? { mult: 14 } : null
    case 'ziggurat':
      return shapes.has('straight') ? { points: 100, mult: 8 } : null
    case 'gardens':
      return shapes.has('flush') ? { mult: 14 } : null
    case 'palm': {
      const grow = s.grow + (v.played === 5 ? 1 : 0)
      return grow > 0 ? { mult: grow } : null
    }
    case 'sixty': {
      const sum = v.counted.reduce((n, c) => n + cardValue(c), 0)
      return sum > 0 && sum % 6 === 0 ? { times: 2 } : null
    }
    case 'eclipse':
      return v.counted.some((c) => c.suit === 'sun') && v.counted.some((c) => c.suit === 'moon') ? { times: 2 } : null
    case 'knuckles': {
      const roll = rollInt(3, run.seed, 'luck', run.luck + t.luck)
      t.luck += 1
      return roll === 0 ? { times: 3 } : null
    }
    case 'treasury': {
      const n = Math.floor((run.silver + t.silver) / 3)
      return n > 0 ? { mult: n } : null
    }
    case 'hammurabi':
      return v.allScore ? { times: 3 } : null
    case 'gilgamesh':
      return { times: 1.5 + s.grow }
    case 'tiamat':
      return { times: 3 }
    case 'epic':
      return run.plays === 1 ? { times: 3 } : null
    default:
      return null
  }
}

/** The level a hand counts at now: its own, or 1 under Nergal's curse. */
export const levelOf = (run: Run, hand: HandType): number => (curseOf(run) === 'nergal' ? 1 : run.levels[hand])

function cardsOf(run: Run, ids: readonly number[]): Card[] {
  return ids.map((id) => {
    const c = cardOf(run, id)
    if (c === null) throw new Error(`no card ${String(id)}`)
    return c
  })
}

/**
 * Scores playing these cards (ids, in the order they score) from the run as it
 * is. The caller checks the move is allowed; the run is not changed.
 */
export function scorePlay(run: Run, ids: readonly number[]): PlayScore {
  const cards = cardsOf(run, ids)
  const { hand, scoring } = evaluate(cards)
  const level = levelOf(run, hand)
  const base = handBase(hand, level)
  const t: Tally = { points: base.points, mult: base.mult, silver: 0, luck: 0, steps: [] }
  t.steps.push({ k: 'hand', hand, level, points: t.points, mult: t.mult })

  const seals = awakeSeals(run)
  let echo = seals.some((s) => s.id === 'echo')
  const counted: Card[] = []
  for (const card of cardsOf(run, scoring)) {
    if (isSilenced(run, card)) {
      t.steps.push({ k: 'card', card: card.id, silenced: true, add: {}, points: t.points, mult: t.mult })
      continue
    }
    counted.push(card)
    scoreCard(t, card, seals, false)
    if (echo) {
      echo = false
      scoreCard(t, card, seals, true)
    }
  }

  const view: PlayView = {
    run,
    played: ids.length,
    shapes: contains(cards),
    counted,
    allScore: ids.length === 5 && counted.length === 5,
  }
  for (const s of seals) {
    const d = handSeal(s, view, t)
    if (d === null) continue
    add(t, d)
    t.steps.push({ k: 'seal', seal: s.uid, add: d, points: t.points, mult: t.mult })
  }

  return {
    hand,
    level,
    scoring,
    steps: t.steps,
    points: t.points,
    mult: t.mult,
    score: Math.floor(t.points * t.mult),
    luckUsed: t.luck,
    silver: t.silver,
  }
}

/** The hand these cards make at its level, for the screen while they are chosen; null for none. */
export function preview(run: Run, ids: readonly number[]): { hand: HandType; level: number; points: number; mult: number } | null {
  if (ids.length === 0 || ids.length > 5) return null
  const cards = ids.map((id) => cardOf(run, id))
  if (cards.some((c) => c === null)) return null
  const { hand } = evaluate(cards.filter((c) => c !== null))
  const level = levelOf(run, hand)
  return { hand, level, ...handBase(hand, level) }
}

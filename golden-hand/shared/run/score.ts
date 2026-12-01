// Scoring a play, beat by beat: the hand's base, each scoring card (its value,
// its finish, the charms that answer it; the echo's second time), then the
// charms that answer the hand. RULES.md, "Scoring a play". Pure: the run is
// read, never changed; `act` applies what comes back.

import { cardValue } from './data/cards'
import { handBase } from './data/hands'
import { awakeCharms, cardOf, curseOf, isSilenced } from './derived'
import { contains, evaluate } from './hands'
import { rollInt } from './rng'
import type { Card, Delta, Finish, HandType, OwnedCharm, Run, ScoreStep, CharmId, Suit } from './types'

export interface PlayScore {
  hand: HandType
  /** The level the hand counted at (1 under the inspector). */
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
  /** Money the golden cards paid. */
  money: number
}

const FINISH: Readonly<Record<Finish, Delta>> = {
  gloss: { mult: 4 },
  engraved: { points: 35 },
  golden: { money: 2 },
}

const SUIT_CHARMS: Partial<Record<CharmId, Suit>> = { clover: 'club', rose: 'heart', ring: 'diamond', feather: 'spade' }

/** What a charm adds when this card scores, or null if it does not answer it. */
function cardCharm(id: CharmId, card: Card): Delta | null {
  if (SUIT_CHARMS[id] !== undefined) return SUIT_CHARMS[id] === card.suit ? { points: 12, mult: 2 } : null
  if (id === 'change') return card.rank <= 5 ? { mult: 4 } : null
  if (id === 'portrait') return card.rank >= 11 && card.rank <= 13 ? { points: 25 } : null
  if (id === 'crown') return card.rank === 12 || card.rank === 13 ? { times: 1.5 } : null
  return null
}

/** The running count of a play. */
interface Tally {
  points: number
  mult: number
  money: number
  luck: number
  steps: ScoreStep[]
}

function add(t: Tally, d: Delta): void {
  t.points += d.points ?? 0
  t.mult += d.mult ?? 0
  if (d.times !== undefined) t.mult *= d.times
  t.money += d.money ?? 0
}

/** One card scoring: its value, its finish, the charms that answer it. */
function scoreCard(t: Tally, card: Card, charms: readonly OwnedCharm[], again: boolean): void {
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
  for (const s of charms) {
    const d = cardCharm(s.id, card)
    if (d === null) continue
    add(t, d)
    t.steps.push({ k: 'charm', charm: s.uid, card: card.id, add: d, points: t.points, mult: t.mult })
  }
}

/** What the play looks like to the hand charms. */
interface PlayView {
  run: Run
  played: number
  shapes: Set<HandType>
  /** The scoring cards that are not silenced. */
  counted: Card[]
  allScore: boolean
}

/** What a charm adds to the hand, or null if it does not speak. */
function handCharm(s: OwnedCharm, v: PlayView, t: Tally): Delta | null {
  const { run, shapes } = v
  switch (s.id) {
    case 'watch':
      return { mult: 4 }
    case 'tophat':
      return { points: 50 }
    case 'twins':
      return shapes.has('pair') ? { mult: 8 } : null
    case 'dancers':
      return shapes.has('twoPair') ? { points: 60, mult: 6 } : null
    case 'fireplace':
      return s.grow > 0 ? { points: s.grow } : null
    case 'bell':
      return run.played === 0 ? { mult: 12 } : null
    case 'glove': {
      const left = run.hand.length - v.played
      return left > 0 ? { mult: 2 * left } : null
    }
    case 'trio':
      return shapes.has('three') ? { mult: 14 } : null
    case 'staircase':
      return shapes.has('straight') ? { points: 100, mult: 8 } : null
    case 'peacock':
      return shapes.has('flush') ? { mult: 14 } : null
    case 'orchid': {
      const grow = s.grow + (v.played === 5 ? 1 : 0)
      return grow > 0 ? { mult: grow } : null
    }
    case 'die': {
      const sum = v.counted.reduce((n, c) => n + cardValue(c), 0)
      return sum > 0 && sum % 6 === 0 ? { times: 2 } : null
    }
    case 'jewel':
      return v.counted.some((c) => c.suit === 'heart') && v.counted.some((c) => c.suit === 'diamond') ? { times: 2 } : null
    case 'wheel': {
      const roll = rollInt(3, run.seed, 'luck', run.luck + t.luck)
      t.luck += 1
      return roll === 0 ? { times: 3 } : null
    }
    case 'safe': {
      const n = Math.floor((run.money + t.money) / 3)
      return n > 0 ? { mult: n } : null
    }
    case 'trophy':
      return v.allScore ? { times: 3 } : null
    case 'eagle':
      return { times: 1.5 + s.grow }
    case 'serpent':
      return { times: 3 }
    case 'curtain':
      return run.plays === 1 ? { times: 3 } : null
    default:
      return null
  }
}

/** The level a hand counts at now: its own, or 1 under the inspector's house rule. */
export const levelOf = (run: Run, hand: HandType): number => (curseOf(run) === 'inspector' ? 1 : run.levels[hand])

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
  const t: Tally = { points: base.points, mult: base.mult, money: 0, luck: 0, steps: [] }
  t.steps.push({ k: 'hand', hand, level, points: t.points, mult: t.mult })

  const charms = awakeCharms(run)
  let echo = charms.some((s) => s.id === 'mirror')
  const counted: Card[] = []
  for (const card of cardsOf(run, scoring)) {
    if (isSilenced(run, card)) {
      t.steps.push({ k: 'card', card: card.id, silenced: true, add: {}, points: t.points, mult: t.mult })
      continue
    }
    counted.push(card)
    scoreCard(t, card, charms, false)
    if (echo) {
      echo = false
      scoreCard(t, card, charms, true)
    }
  }

  const view: PlayView = {
    run,
    played: ids.length,
    shapes: contains(cards),
    counted,
    allScore: ids.length === 5 && counted.length === 5,
  }
  for (const s of charms) {
    const d = handCharm(s, view, t)
    if (d === null) continue
    add(t, d)
    t.steps.push({ k: 'charm', charm: s.uid, add: d, points: t.points, mult: t.mult })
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
    money: t.money,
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

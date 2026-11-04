import { ACTIONS, HAND, STARTING_COINS, courtOf, roleOf } from '../../../shared/data/court'
import type { CoupAction, CoupEvent, CoupLossWhy, CoupOptions, CoupRole } from '../../../shared/protocol'
import { shuffle } from '../../../shared/random'

// The box's rules as plain data, run on the host's phone. A game is dealt
// and played until one player is left; with more games to win, the next
// is dealt in the same round. Every move clones the state and changes the
// clone (moves.ts); this file holds the state and the small steps.

/** A turn's action, picked: income if the time runs out. */
export const TURN_MS = 45_000
/** The others' say on an action or a block: silence lets it go. */
export const RESPOND_MS = 15_000
export const LOSE_MS = 20_000
export const EXCHANGE_MS = 30_000
export const EXAMINE_MS = 20_000
export const BETWEEN_MS = 12_000
/** A player whose phone is gone gets this long, not the whole decision. */
export const AWAY_MS = 5_000
const LOG_SIZE = 8

export type Phase = 'turn' | 'respond' | 'blocked' | 'lose' | 'exchange' | 'examine' | 'between' | 'over'

export type Event = { n: number } & CoupEvent

type Said = CoupEvent

/** What follows once the cards owed have been given up. */
export type Step = 'end' | 'resolve' | 'reopen' | 'stands'

/** The action in the air. */
export interface Claim {
  actor: string
  action: CoupAction
  target: string | null
  role: CoupRole | null
  /** Coins paid up front, given back if the claim is caught as a lie. */
  paid: number
  /** A challenge on the claim lost: it can't be challenged again. */
  proven: boolean
  block: { by: string; role: CoupRole } | null
  /** Let it go in the window open now. */
  passed: string[]
}

export interface State {
  options: CoupOptions
  /** Seat order, fixed for the round; turns run down it. */
  ids: string[]
  /** Face-down cards: each player's influence. */
  hands: Record<string, number[]>
  /** Face-up cards, lost. */
  lost: Record<string, number[]>
  coins: Record<string, number>
  /** The court deck, face down; the top is the last. */
  court: number[]
  turn: number
  phase: Phase
  until: number
  claim: Claim | null
  /** Cards owed, in order: the first one is being chosen when the phase is `lose`. */
  losses: { who: string; why: CoupLossWhy }[]
  after: Step
  /** Drawn on an exchange, waiting with the actor's hand. */
  drawn: number[]
  /** An examination: whose card, and the card shown once they pick it. */
  examine: { of: string; shown: number | null } | null
  /** This game's players out, in the order they fell. */
  out: string[]
  log: Event[]
  n: number
  gameNo: number
  wins: Record<string, number>
  winner: string | null
  champion: string | null
}

export const current = (s: State): string => s.ids[s.turn] ?? ''

export const isAlive = (s: State, id: string): boolean => (s.hands[id]?.length ?? 0) > 0

export const alive = (s: State): string[] => s.ids.filter((id) => isAlive(s, id))

export const holds = (s: State, id: string, role: CoupRole): boolean => (s.hands[id] ?? []).some((c) => roleOf(c) === role)

export function say(s: State, e: Said): void {
  s.n += 1
  s.log = [{ ...e, n: s.n }, ...s.log].slice(0, LOG_SIZE)
}

/** A blank round, before its first deal. */
export function blank(options: CoupOptions, ids: readonly string[]): State {
  return {
    options,
    ids: [...ids],
    hands: {},
    lost: {},
    coins: {},
    court: [],
    turn: 0,
    phase: 'turn',
    until: 0,
    claim: null,
    losses: [],
    after: 'end',
    drawn: [],
    examine: null,
    out: [],
    log: [],
    n: 0,
    gameNo: 0,
    wins: Object.fromEntries(ids.map((id) => [id, 0])),
    winner: null,
    champion: null,
  }
}

/** Takes the court's top card. The deck never runs dry: 15 cards, at most 12 in hands, 2 more drawn. */
export function drawCard(s: State): number {
  const card = s.court.pop()
  if (card === undefined) throw new Error('the court is empty')
  return card
}

/** Deals a game: two cards and two coins each (one for the first player of two), `first` to move. */
export function deal(s: State, now: number, first: number): void {
  s.court = shuffle(courtOf(s.options))
  s.hands = {}
  s.lost = {}
  s.coins = {}
  for (const id of s.ids) {
    s.hands[id] = Array.from({ length: HAND }, () => drawCard(s))
    s.lost[id] = []
    s.coins[id] = STARTING_COINS
  }
  // Two players: the one who starts has one coin, not two.
  const starter = s.ids[first] ?? ''
  if (s.ids.length === 2) s.coins[starter] = STARTING_COINS - 1
  s.turn = first
  s.phase = 'turn'
  s.until = now + TURN_MS
  s.claim = null
  s.losses = []
  s.after = 'end'
  s.drawn = []
  s.examine = null
  s.out = []
  s.winner = null
  s.gameNo += 1
  say(s, { k: 'deal', game: s.gameNo, first: starter })
}

/** The characters `id` may claim to block the action in the air, now. */
export function blockRoles(s: State, id: string): CoupRole[] {
  const c = s.claim
  if (s.phase !== 'respond' || !c || c.block || id === c.actor || !isAlive(s, id) || c.passed.includes(id)) return []
  const rule = ACTIONS[c.action]
  if (rule.blockedBy === 'anyone' || (rule.blockedBy === 'target' && c.target === id)) return rule.blockers(s.options.fifth)
  return []
}

/** Whether `id` may challenge the claim in the air (the action's, or the block's). */
export function mayChallenge(s: State, id: string): boolean {
  const c = s.claim
  if (!c || !isAlive(s, id) || c.passed.includes(id)) return false
  if (s.phase === 'respond') return c.role !== null && !c.proven && id !== c.actor
  if (s.phase === 'blocked') return !!c.block && id !== c.block.by
  return false
}

/** Who may still answer the window open now: it closes once this is empty. */
export function waitingOn(s: State): string[] {
  if (s.phase !== 'respond' && s.phase !== 'blocked') return []
  return s.ids.filter((id) => mayChallenge(s, id) || blockRoles(s, id).length > 0)
}

/** Shows a card a challenge asked for, puts it back in the court, and draws another in its place. */
export function prove(s: State, id: string, role: CoupRole): void {
  const hand = s.hands[id] ?? []
  const at = hand.findIndex((c) => roleOf(c) === role)
  if (at < 0) return
  const [card] = hand.splice(at, 1)
  if (card !== undefined) s.court = shuffle([...s.court, card])
  hand.push(drawCard(s))
}

/** A card turned face up: an influence lost. The last one sends its player out, their coins to the treasury. */
export function reveal(s: State, who: string, card: number, why: CoupLossWhy): void {
  const hand = s.hands[who] ?? []
  const at = hand.indexOf(card)
  if (at < 0) return
  hand.splice(at, 1)
  s.lost[who] = [...(s.lost[who] ?? []), card]
  say(s, { k: 'lose', who, role: roleOf(card), why })
  if (hand.length > 0) return
  s.out.push(who)
  s.coins[who] = 0
  say(s, { k: 'out', who })
}

/** Where a player finished this game: the first out 0, then up; those still in above them all. */
export function placeOf(s: State, id: string): number {
  const at = s.out.indexOf(id)
  if (at >= 0) return at
  return s.out.length + (s.hands[id]?.length ?? 0)
}

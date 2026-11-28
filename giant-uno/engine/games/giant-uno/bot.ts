import { COLORS, DECK } from '../../../shared/data/deck'
import type { UnoCard, UnoColor, UnoSeat, UnoView } from '../../../shared/protocol'

// A computer player, one decision at a time, from what its own seat sees
// (its view: its hand, everyone's counts, the top of the pile), never
// anybody else's cards. It plays the card that keeps its hand flowing,
// saves its action cards for a player close to going out, calls the colour
// it holds most, says «وحدة!» (now and then it forgets), catches a player
// who forgot, and challenges a Draw Four only when the numbers say it was
// likely a bluff. Every decision the engine can wait on a seat for has an
// answer here; each comes with the pause a person would take.

export type BotAction =
  | { type: 'play'; card: number; color?: UnoColor; target?: string }
  | { type: 'draw' }
  | { type: 'pass' }
  | { type: 'color'; color: UnoColor }
  | { type: 'call' }
  | { type: 'catch'; who: string }
  | { type: 'accept' }
  | { type: 'challenge' }

type Play = Extract<BotAction, { type: 'play' }>

export interface BotStep {
  action: BotAction
  /** How long before it is made (ms): a person's pause, never instant. */
  wait: number
}

type Rand = () => number
type Span = readonly [number, number]

/** A card, a draw, a pass, «وحدة!»: readable, never instant. */
export const MOVE_MS: Span = [800, 1400]
/** Someone is down to one without the call: the move waits, so the table can catch them. */
export const EXPOSED_MS: Span = [2400, 3000]
/** The first colour, or a Draw Four to answer. */
export const THINK_MS: Span = [1200, 1900]
/** Noticing a player who forgot «وحدة!». */
export const CATCH_MS: Span = [1500, 2600]
/** Remembering «وحدة!» after forgetting it on the way down. */
export const LATE_MS: Span = [900, 1600]

/** Forgets «وحدة!» on the way down to one card. */
export const FORGET_ODDS = 0.2
/** Down to one without it: says it late. */
export const LATE_ODDS = 0.3
/** Each other computer notices a player who forgot. */
export const CATCH_ODDS = 0.45
/** Plays a Draw Four holding the colour, against a player about to go out. */
export const BLUFF_ODDS = 0.3
/** Challenges when the player most likely held the colour. */
export const CHALLENGE_AT = 0.7
/** A player down to this many is the one to stop. */
const CLOSE = 2

const span = ([lo, hi]: Span, rand: Rand): number => Math.round(lo + rand() * (hi - lo))

const anyColor = (rand: Rand): UnoColor => COLORS[Math.floor(rand() * COLORS.length)] ?? 'red'

/** The seat `steps` along the direction of play from seat `from`. */
function seatFrom(view: UnoView, from: number, steps: number): UnoSeat | undefined {
  const n = view.seats.length
  return view.seats[(((from + view.dir * steps) % n) + n) % n]
}

/** The colour most of these cards are in (a tie: the one with more points to shed); null holding no colour. */
export function bestColor(cards: readonly UnoCard[]): UnoColor | null {
  let best: UnoColor | null = null
  let most = 0
  let weight = 0
  for (const color of COLORS) {
    const mine = cards.filter((c) => c.color === color)
    const points = mine.reduce((sum, c) => sum + (c.kind === 'number' ? (c.value ?? 0) : 20), 0)
    if (mine.length > most || (mine.length === most && mine.length > 0 && points > weight)) {
      best = color
      most = mine.length
      weight = points
    }
  }
  return best
}

/**
 * The odds that the player whose Draw Four I face held the colour after
 * all: their count against the share of that colour among the cards I
 * cannot see.
 */
export function heldOdds(view: UnoView): number {
  const at = view.seats.findIndex((s) => s.you)
  // The four came from the seat before mine: play passed on to me.
  const by = seatFrom(view, at, -1)
  const over = view.challenge?.over
  if (!by || !over) return 0
  const unseen = DECK.length - view.hand.length - 1
  const left = DECK.filter((c) => c.color === over).length - view.hand.filter((c) => c.color === over).length
  const share = Math.max(0, left) / Math.max(1, unseen)
  return 1 - (1 - share) ** by.count
}

interface Table {
  /** The next player, who takes a skip, a draw or a hunt. */
  next: UnoSeat | undefined
  prev: UnoSeat | undefined
  players: number
  house: UnoView['options']['house']
  /** I hold the colour to follow: a Draw Four now is a bluff. */
  holding: boolean
  bluff: boolean
  /** The opponent with the fewest cards: who a swap is with. */
  fewest: UnoSeat | undefined
}

/** What a card is worth playing now, or null when it is not to be played. */
function worth(card: UnoCard, rest: readonly UnoCard[], color: UnoColor, t: Table): number | null {
  if (rest.length === 0) return 1000
  const danger = !!t.next && t.next.count <= CLOSE
  // Stay in the colour most of the hand is in: the next turn has a card too.
  const keep = 4 * rest.filter((c) => c.color === color).length
  switch (card.kind) {
    case 'number':
      return keep + (card.value ?? 0) * 0.4
    case 'skip':
      return keep - 3 + (danger ? 45 : 0)
    case 'draw2':
      return keep - 3 + (danger ? 60 : 0)
    case 'reverse': {
      if (t.players === 2) return keep - 3 + (danger ? 45 : 0)
      // The turn goes back the other way: good against the next player, bad when the one before is as close.
      const back = !!t.prev && t.prev.count <= CLOSE
      return keep - 3 + (danger && !back ? 30 : 0) - (back ? 25 : 0)
    }
    case 'wild':
      return keep - 25
    case 'wild4':
      if (t.holding && !(danger && t.bluff)) return null
      return keep - 20 + (danger ? 70 : 0)
    case 'custom':
      return houseWorth(rest, color, t, danger, keep)
  }
}

function houseWorth(rest: readonly UnoCard[], color: UnoColor, t: Table, danger: boolean, keep: number): number | null {
  switch (t.house) {
    case 'again':
      return rest.some((c) => c.color === color) ? keep - 8 : keep - 30
    case 'swap':
      // Only for a smaller hand than the one I would keep.
      if (!t.fewest || t.fewest.count >= rest.length) return null
      return 30 + 6 * (rest.length - t.fewest.count)
    case 'hunt':
      return keep - 15 + (danger ? 70 : 0)
    case 'dump': {
      const dumped = rest.filter((c) => c.color === color).length
      return dumped === rest.length ? 900 : 12 * dumped - 20
    }
    case 'wild':
      return keep - 25
  }
}

/**
 * The card to play now, or null to draw (or to pass, after drawing). A card
 * it would rather not play (a swap for a bigger hand) still goes down when
 * the pile is empty: drawing nothing and passing, with a card that fits,
 * could hold the table up forever.
 */
function choose(view: UnoView, rand: Rand): Play | null {
  const at = view.seats.findIndex((s) => s.you)
  const others = view.seats.filter((s) => !s.you)
  const t: Table = {
    next: seatFrom(view, at, 1),
    prev: seatFrom(view, at, -1),
    players: view.seats.length,
    house: view.options.house,
    holding: view.hand.some((c) => c.color === view.color),
    bluff: rand() < BLUFF_ODDS,
    fewest: others.reduce<UnoSeat | undefined>((low, s) => (!low || s.count < low.count ? s : low), undefined),
  }
  let best: { score: number; play: Play } | null = null
  let rather: Play | null = null
  for (const id of view.playable) {
    const card = view.hand.find((c) => c.id === id)
    if (!card) continue
    const rest = view.hand.filter((c) => c.id !== id)
    const color = card.color ?? bestColor(rest) ?? anyColor(rand)
    const play: Play = { type: 'play', card: id }
    if (card.color === null) play.color = color
    if (card.kind === 'custom' && t.house === 'swap' && t.fewest) play.target = t.fewest.id
    const score = worth(card, rest, color, t)
    if (score === null) {
      rather ??= play
      continue
    }
    const jittered = score + rand() * 0.5
    if (!best || jittered > best.score) best = { score: jittered, play }
  }
  return best?.play ?? (view.drawn === null && view.pile === 0 ? rather : null)
}

const live = (phase: UnoView['phase']) => phase === 'play' || phase === 'color' || phase === 'challenge'

/**
 * This seat's next decision and the pause before it, or null when it has
 * nothing to do. `rand` makes the choices a person's would vary: pass one
 * seeded per situation (`seeded`) and the same situation gets the same
 * answer however often it is asked.
 */
export function botStep(view: UnoView, rand: Rand = Math.random): BotStep | null {
  if (!view.dealt || !live(view.phase)) return null
  const me = view.seats.find((s) => s.you)
  if (!me) return null
  // Out of turn too: a player down to one who forgot «وحدة!» can be caught before the next move.
  const forgot = view.seats.find((s) => s.exposed && !s.you)
  if (forgot && rand() < CATCH_ODDS) return { action: { type: 'catch', who: forgot.id }, wait: span(CATCH_MS, rand) }
  if (me.exposed && view.canCall && rand() < LATE_ODDS) return { action: { type: 'call' }, wait: span(LATE_MS, rand) }
  if (view.turn !== me.id) return null

  if (view.phase === 'color') {
    return { action: { type: 'color', color: bestColor(view.hand) ?? anyColor(rand) }, wait: span(THINK_MS, rand) }
  }
  if (view.phase === 'challenge') {
    return { action: { type: heldOdds(view) >= CHALLENGE_AT ? 'challenge' : 'accept' }, wait: span(THINK_MS, rand) }
  }
  const pace = view.seats.some((s) => s.exposed) ? EXPOSED_MS : MOVE_MS
  const play = choose(view, rand)
  if (!play) return { action: { type: view.drawn !== null ? 'pass' : 'draw' }, wait: span(pace, rand) }
  // Going down to one: say it first, unless it slips the mind.
  if (view.hand.length === 2 && view.canCall && rand() >= FORGET_ODDS) return { action: { type: 'call' }, wait: span(pace, rand) }
  return { action: play, wait: span(pace, rand) }
}

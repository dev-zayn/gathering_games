import { DECKS, type DeckId } from '../../../shared/data/cards'
import { HOTELS, HOUSES, SPACES, START_CASH } from '../../../shared/data/board'
import type { TokenId } from '../../../shared/data/tokens'
import type { AuctionView, CashWhy, Dice, Line, MonoEvent, MonopolyOptions, Party, Phase, PlayerStats, RentView, Step, TradeView } from '../../../shared/protocol'
import { shuffle } from '../../../shared/random'
import { eventMs, paceOf } from '../../../shared/timing'

// The box's rules as plain data, run on the host's phone. Every move clones
// the state and changes the clone; this file holds the state and its smallest
// steps. Every change of the table goes through `say`, in the order it happens,
// because the phones replay the log and demand the truth at the end of it.

export const PICK_MS = 25_000
export const ORDER_MS = 20_000
export const ROLL_MS = 60_000
export const DECIDE_MS = 40_000
export const AFTER_MS = 25_000
export const DEBT_MS = 90_000
export const TRADE_MS = 60_000
export const AUCTION_OPEN_MS = 12_000
export const AUCTION_BID_MS = 7_000
/** After a landing's theatre the owner has this long to ask before the next roll may close it. */
export const RENT_HOLD_MS = 6_000
/** A disconnected human's decisions wait this long, then the bot brain plays them. */
export const AWAY_MS = 5_000
/** Whatever else happens at the table, a clock never fires before this long after the theatre. */
export const GRACE_MS = 3_000
/** The platform cuts a round at two hours: without a limit the game ends a little before. */
export const CAP_MIN = 110
export const LOG_SIZE = 80
export const VIEW_LOG = 40

const BOT_NAMES = ['الحجّي', 'أم علي', 'أبو جاسم', 'الأستاذ', 'عمو سعيد', 'أم حسن', 'الدلّال']

export const isBot = (id: string): boolean => id.startsWith('bot:')

export interface PlayerState {
  id: string
  token: TokenId | null
  cash: number
  at: number
  /** Tries made so far in jail; null when free. */
  jail: number | null
  /** Get-out-of-jail cards held: each remembers the deck it goes back under. */
  cards: DeckId[]
  stats: PlayerStats
}

export interface TileState {
  owner: string
  level: number
  mortgaged: boolean
}

export interface DebtState {
  who: string
  to: Party
  amount: number
  /** 0 until the moves' theatre is known: `tidy` starts the clock. */
  until: number
  why: CashWhy
  tile?: number
}

/** What the turn goes back to once the hammer falls; `next`: its player is gone, the next one's turn. */
export type Back = Step | 'next'

export interface State {
  options: MonopolyOptions
  /** Humans in join order, then the computer players. */
  seats: string[]
  /** The order of play, once set. */
  order: string[]
  botNames: Record<string, string>
  p: Record<string, PlayerState>
  /** One per space: null is the bank's. */
  tiles: (TileState | null)[]
  houses: number
  hotels: number
  pot: number
  /** Top first; a card played goes under (the end). */
  decks: Record<DeckId, number[]>
  phase: Phase
  step: Step
  round: number
  turn: string | null
  /** The clock of the phase or step (paused under a debt or an auction, re-armed after). */
  until: number
  busyUntil: number
  /** The host's clock for the move in hand: set on the clone by every entry point. */
  now: number
  /** What `until` was armed for: a new wait gets a fresh clock. */
  clockKey: string
  dice: Dice | null
  /** Doubles in a row this turn. */
  streak: number
  /** The last roll was doubles: the player rolls again after the move. */
  again: boolean
  /** The last move sent the turn's player to jail: the turn ends with it. */
  jailedNow: boolean
  /** Rolls so far, so a second roll in a turn gets a fresh clock. */
  rolls: number
  offer: number | null
  auction: AuctionView | null
  /** Deeds of a bankrupt, waiting for the hammer one after another. */
  queue: number[]
  back: Back
  /** Rents not asked for yet, oldest first: a roll by anyone but the payer closes theirs. */
  rents: RentView[]
  debts: DebtState[]
  /** A move waiting on a payment: the third failed jail try. */
  pendingMove: { who: string; steps: number } | null
  trades: TradeView[]
  nextTrade: number
  /** The round each player last proposed a trade. */
  offerRound: Record<string, number>
  orderRolls: Record<string, Dice | null>
  /** Who the roll for first is still between. */
  orderAmong: string[]
  orderEpoch: number
  endsAt: number
  log: Line[]
  n: number
  winner: string | null
  /** First out first. */
  out: string[]
  /** Humans whose phone is gone, since when. */
  away: Record<string, number>
  /** When the next computer (or absent) move is due; 0: none. */
  botAt: number
  /** A computer move refused: a bug by definition, and the tests look here. */
  fumbles: number
  fumbleUntil: number
}

const blankStats = (): PlayerStats => ({ rentPaid: 0, rentEarned: 0, jailed: 0, doubles: 0, bought: 0, built: 0, trades: 0, worthByRound: [] })

/** A deck fresh from the box, shuffled. */
const deckOf = (id: DeckId): number[] => shuffle(DECKS[id].map((_, i) => i))

/** A table before anyone has picked a token. */
export function blank(options: MonopolyOptions, humans: readonly string[], now: number): State {
  const bots = Array.from({ length: options.bots }, (_, i) => `bot:${String(i + 1)}`)
  const seats = [...humans, ...bots]
  const botNames: Record<string, string> = {}
  bots.forEach((id, i) => {
    botNames[id] = BOT_NAMES[i % BOT_NAMES.length] ?? '؟'
  })
  const p: Record<string, PlayerState> = {}
  for (const id of seats) p[id] = { id, token: null, cash: START_CASH, at: 0, jail: null, cards: [], stats: blankStats() }
  return {
    options,
    seats,
    order: [...seats],
    botNames,
    p,
    tiles: Array.from({ length: SPACES }, () => null),
    houses: HOUSES,
    hotels: HOTELS,
    pot: 0,
    decks: { chance: deckOf('chance'), chest: deckOf('chest') },
    phase: 'pick',
    step: 'roll',
    round: 0,
    turn: null,
    until: 0,
    busyUntil: now,
    now,
    clockKey: '',
    dice: null,
    streak: 0,
    again: false,
    jailedNow: false,
    rolls: 0,
    offer: null,
    auction: null,
    queue: [],
    back: 'after',
    rents: [],
    debts: [],
    pendingMove: null,
    trades: [],
    nextTrade: 1,
    offerRound: {},
    orderRolls: {},
    orderAmong: [],
    orderEpoch: 0,
    endsAt: now + (options.limitMin > 0 ? options.limitMin : CAP_MIN) * 60_000,
    log: [],
    n: 0,
    winner: null,
    out: [],
    away: {},
    botAt: 0,
    fumbles: 0,
    fumbleUntil: 0,
  }
}

/** A seated player's state: callers have checked the id is at the table. */
export function P(s: State, id: string): PlayerState {
  const p = s.p[id]
  if (!p) throw new Error(`no player ${id}`)
  return p
}

export const isOut = (s: State, id: string): boolean => s.out.includes(id)

/** Those still in, in the order of play. */
export const active = (s: State): string[] => s.order.filter((id) => !isOut(s, id))

/** Says it to the table: the log, and the time every phone will take to watch it. */
export function say(s: State, e: MonoEvent): void {
  s.n += 1
  s.log.push({ n: s.n, e })
  if (s.log.length > LOG_SIZE) s.log.splice(0, s.log.length - LOG_SIZE)
  s.busyUntil = Math.max(s.now, s.busyUntil) + eventMs(e) / paceOf(e, s.turn !== null && isBot(s.turn))
}

export const busy = (s: State): number => Math.max(s.now, s.busyUntil)

/** The rents this player's roll would close: everyone's but their own as payer ("before the next player rolls"). */
export const closedBy = (s: Pick<State, 'rents'>, roller: string): RentView[] => s.rents.filter((r) => r.payer !== roller)

/**
 * Until when this player's roll waits for owners who may still ask: only for rents
 * the roll would close, and not their own as owner (their roll, their loss). 0: it doesn't.
 */
export function rollHeldUntil(s: Pick<State, 'rents' | 'now'>, roller: string): number {
  const until = Math.max(0, ...closedBy(s, roller).filter((r) => r.owner !== roller).map((r) => r.holdUntil))
  return until > s.now ? until : 0
}

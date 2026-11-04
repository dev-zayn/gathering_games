// The wire protocol between the phones and the game server — one WebSocket
// per phone at `/ws`, JSON text frames. The server is authoritative: phones
// send intents, the server answers with a personalised `RoomView` (never
// anybody else's secrets) after every change.
//
// Channels (Bun's native WebSocket pub/sub): every socket in a room is
// subscribed to `room:<code>` (room-wide notifications) and to its own
// `player:<id>` (turn notifications). Game state is never published — each
// phone's view is different, so it's sent socket by socket.

import type { OnlineGameId } from './games'

// ── Client → server ─────────────────────────────────────────────────────────

export type ClientMessage =
  | { t: 'create'; game: OnlineGameId; name: string }
  | { t: 'join'; code: string; name: string }
  /** Reclaim a seat after a dropped connection or a reload. */
  | { t: 'rejoin'; code: string; playerId: string; secret: string }
  /** Host only, lobby only. `options` is validated by the game's engine. */
  | { t: 'start'; options: unknown }
  /** A move in the running game — validated by the game's engine. */
  | { t: 'act'; action: unknown }
  /** Host only: back to the lobby, ending the game in progress. */
  | { t: 'lobby' }
  /** Host only, lobby only. */
  | { t: 'kick'; playerId: string }
  | { t: 'leave' }
  | { t: 'ping' }

// ── Server → client ─────────────────────────────────────────────────────────

export type ServerMessage =
  /** Your seat: keep it to `rejoin` with. */
  | { t: 'session'; code: string; playerId: string; secret: string }
  | { t: 'room'; room: RoomView }
  /** Arabic, customer-facing. `fatal` means the seat is gone (bad code, kicked). */
  | { t: 'error'; message: string; fatal?: boolean }
  /**
   * A realtime notification, published on a channel: `turn` on your private
   * `player:<id>` channel the moment the game starts waiting on you; `room` on
   * the `room:<code>` channel for everyone (joins, leaves, the game starting).
   */
  | { t: 'notify'; kind: 'turn' | 'room'; text: string }
  | { t: 'pong' }

export interface PlayerSummary {
  id: string
  name: string
  connected: boolean
}

export interface RoomView {
  code: string
  game: OnlineGameId
  /** Your player id. */
  you: string
  hostId: string
  players: PlayerSummary[]
  stage: 'lobby' | 'playing'
  view: GameView | null
  /** Set while the game is waiting on YOU — what to do, in Arabic. Drives the turn alert. */
  yourTurn: string | null
  /** Server clock (epoch ms) when this view was sent — for timers across phones. */
  now: number
}

export type GameView = CoupView

// ── انقلاب ──────────────────────────────────────────────────────────────────

/** The court's six characters. A game deals five of them: the Ambassador or the Inquisitor, never both. */
export const COUP_ROLES = ['duke', 'assassin', 'captain', 'ambassador', 'inquisitor', 'contessa'] as const
export type CoupRole = (typeof COUP_ROLES)[number]

/** Who sits fifth at court: the box's Ambassador, or the Inquisitor of the newer edition. */
export type CoupFifth = 'ambassador' | 'inquisitor'

/** The eight things a turn can be. Income, foreign aid and a coup need no character. */
export const COUP_ACTIONS = ['income', 'aid', 'coup', 'tax', 'assassinate', 'steal', 'exchange', 'examine'] as const
export type CoupAction = (typeof COUP_ACTIONS)[number]

/** Games to win to take the round: one game, or the first to two or three. */
export const COUP_WINS = [1, 2, 3] as const
export type CoupWins = (typeof COUP_WINS)[number]

export interface CoupOptions {
  wins: CoupWins
  fifth: CoupFifth
}

/** A court card: `id` is the card on the wire (stable for the round), `role` what it is. */
export interface CoupCard {
  id: number
  role: CoupRole
}

/** Why an influence was lost: a challenge lost, a lie caught, a coup, an assassination. */
export type CoupLossWhy = 'challenge' | 'caught' | 'coup' | 'assassinate' | 'timeout'

/**
 * What happened, as plain public data: never a card that stayed face down.
 * The phones word it (the line's `text`) and play it (the table's effects).
 */
export type CoupEvent =
  | { k: 'deal'; game: number; first: string }
  /** An action declared, and what it cost up front (a coup's 7, an assassination's 3). */
  | { k: 'declare'; by: string; action: CoupAction; target: string | null; role: CoupRole | null; paid: number }
  /** Coins taken: from the treasury (`from` null) or from another player. */
  | { k: 'coins'; to: string; from: string | null; amount: number; action: CoupAction }
  | { k: 'refund'; to: string; amount: number }
  | { k: 'challenge'; by: string; of: string; role: CoupRole; truthful: boolean }
  | { k: 'block'; by: string; of: string; role: CoupRole; action: CoupAction }
  | { k: 'stopped'; by: string; of: string; action: CoupAction }
  | { k: 'lose'; who: string; role: CoupRole; why: CoupLossWhy }
  | { k: 'out'; who: string }
  | { k: 'exchange'; by: string; drew: number }
  | { k: 'examine'; by: string; of: string; forced: boolean }
  | { k: 'timeout'; who: string }
  | { k: 'win'; who: string; champion: boolean }

/** One line of the table's talk, worded for this phone. */
export interface CoupLine {
  n: number
  text: string
  /** `you`: your doing; `hit`: it lands on you; `plain`: neither. */
  tone: 'you' | 'hit' | 'plain'
  e: CoupEvent
}

export interface CoupSeat {
  id: string
  name: string
  connected: boolean
  you: boolean
  coins: number
  /** Face-down cards still held: the influence left. */
  hidden: number
  /** Cards lost, face up, in the order they fell. */
  lost: CoupRole[]
  out: boolean
  /** Games won this round. */
  wins: number
}

/** The move in the air: the action declared, and the block on it if there is one. */
export interface CoupClaim {
  actor: string
  action: CoupAction
  target: string | null
  /** The character the action claims (null for foreign aid). */
  role: CoupRole | null
  /** A challenge on the claim was answered: it stands. */
  proven: boolean
  block: { by: string; role: CoupRole } | null
  /** Let it go in the window open now. */
  passed: string[]
  /** May still answer the window open now. */
  waiting: string[]
}

export interface CoupView {
  game: 'coup'
  options: CoupOptions
  /**
   * `turn`: the player to move picks an action. `respond`: the others may
   * challenge it (or the right one block it). `blocked`: the block may be
   * challenged. `lose`: someone gives up a card. `exchange`: the actor
   * picks the cards to keep. `examine`: the target shows a card, then the
   * Inquisitor rules on it. `between`: the next game is coming. `over`.
   */
  phase: 'turn' | 'respond' | 'blocked' | 'lose' | 'exchange' | 'examine' | 'between' | 'over'
  /** Dealt into this round (a late joiner watches). */
  dealt: boolean
  seats: CoupSeat[]
  /** Your face-down cards. */
  hand: CoupCard[]
  /** Cards in the court deck. */
  court: number
  /** Whose turn it is. */
  turn: string
  /** The decision's deadline (host epoch ms). */
  until: number
  claim: CoupClaim | null
  /** On your turn: 10 coins or more, so a coup is the only move. */
  mustCoup: boolean
  /** You may challenge what is in the air now. */
  canChallenge: boolean
  /** The characters you may claim to block what is in the air now. */
  canBlock: CoupRole[]
  /** You may let it go. */
  canPass: boolean
  /** Who gives up a card now, and why. */
  losing: { who: string; why: CoupLossWhy } | null
  /** Yours to pick from on an exchange: your hand and the cards drawn, and how many to keep. */
  exchange: { cards: CoupCard[]; keep: number } | null
  /**
   * An examination: who looks at whose card, whether it has been shown, and
   * the card itself, on the Inquisitor's phone only.
   */
  examine: { by: string; of: string; shown: boolean; card: CoupCard | null } | null
  log: CoupLine[]
  /** 1 for the first game of the round. */
  gameNo: number
  /** This game's winner, once it is decided. */
  winner: string | null
  /** The round's winner, once someone has won enough games. */
  champion: string | null
}

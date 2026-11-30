// What the host's phone and the other says about the game: the options, the
// moves, the events (every change of the board, in order) and each phone's
// view. A view is under the relay's 16 KiB frame: keep it small.

import type { PieceType, Side, Square } from './chess/types'
import type { OnlineGameId } from './games'

/** The computer's three players, weakest first. */
export type BotLevel = 'easy' | 'medium' | 'hard'
export const BOT_LEVELS: readonly BotLevel[] = ['easy', 'medium', 'hard']

/** A clock: minutes each and seconds added after every move. `none`: no clock at all. */
export type ClockId = 'none' | '3+2' | '5+3' | '10+5' | '15+10' | '30+0'
export const CLOCKS: Readonly<Record<ClockId, { base: number; inc: number }>> = {
  none: { base: 0, inc: 0 },
  '3+2': { base: 3, inc: 2 },
  '5+3': { base: 5, inc: 3 },
  '10+5': { base: 10, inc: 5 },
  '15+10': { base: 15, inc: 10 },
  '30+0': { base: 30, inc: 0 },
}
export const CLOCK_IDS = Object.keys(CLOCKS) as ClockId[]

export interface ChessOptions {
  clock: ClockId
  /** Who takes white in a room: the host, the guest, or a coin. */
  white: 'host' | 'guest' | 'random'
  /** Against the computer on this phone: its level, and the side the player takes. */
  bot: { level: BotLevel; side: Side | 'random' } | null
  /** Two people passing this one phone. */
  local: boolean
}

export const DEFAULT_OPTIONS: ChessOptions = { clock: 'none', white: 'random', bot: null, local: false }

/** Why a game ended. */
export type OverWhy =
  | 'mate'
  | 'resign'
  | 'time'
  /** The flag fell, but the other side has nothing left to mate with. */
  | 'timeMaterial'
  | 'stalemate'
  | 'repetition'
  | 'fifty'
  | 'material'
  | 'agreed'
  /** Gone from the room too long: the other claimed the game. */
  | 'away'

export type ChessEvent =
  /** The pieces set out: who plays which side. */
  | { k: 'start'; white: string; black: string }
  /** One move. `ply` counts from 1. Every detail the screen needs to play it without the rules. */
  | {
      k: 'move'
      ply: number
      by: Side
      uci: string
      san: string
      from: Square
      to: Square
      piece: PieceType
      captured?: PieceType
      promotion?: PieceType
      castle?: 'k' | 'q'
      ep?: true
      check?: true
      mate?: true
    }
  /** A draw offered by `by`. */
  | { k: 'offer'; by: Side }
  /** The offer is off: turned down, or lapsed when the one offered made a move instead. */
  | { k: 'offerOff'; by: Side; how: 'declined' | 'lapsed' }
  /** Moves taken back (against the computer, or two on one phone): the board it comes back to, and its last move. */
  | { k: 'undo'; plies: number; fen: string; last: { from: Square; to: Square } | null }
  /** `winner` null: a draw. */
  | { k: 'over'; winner: Side | null; why: OverWhy }

export interface Line {
  n: number
  e: ChessEvent
}

export type ChessAction =
  | { type: 'move'; uci: string }
  | { type: 'resign' }
  | { type: 'offer' }
  | { type: 'accept' }
  | { type: 'decline' }
  | { type: 'undo' }
  /** The other side has been gone too long: the game is this side's. */
  | { type: 'claim' }

/** What this phone may do this instant: the keys draw from this. */
export interface Can {
  /** It is this phone's move (two on one phone: always, in play). */
  move: boolean
  resign: boolean
  offer: boolean
  /** A draw offered to this phone. */
  answer: boolean
  undo: boolean
  claim: boolean
}

export interface PlayerView {
  id: string
  name: string
  side: Side
  /** A computer player, and how strong. */
  bot?: BotLevel
  /** Gone from the room (their phone dropped). */
  away?: boolean
}

/** The clocks, ms left each. `running`: whose is counting, since `since` (host epoch ms). */
export interface ClockView {
  w: number
  b: number
  inc: number
  running: Side | null
  since: number
}

export interface ChessView {
  game: 'chess'
  phase: 'play' | 'over'
  options: ChessOptions
  players: PlayerView[]
  /** Which side this phone plays: both on one phone, none watching. */
  you: Side | 'both' | null
  /** The board now (FEN). */
  fen: string
  turn: Side
  /** Every move so far, in standard notation. */
  sans: string[]
  /** The last move, for its marks. */
  last: { from: Square; to: Square } | null
  clock: ClockView | null
  /** A draw on the table, offered by this side. */
  offer: Side | null
  result: { winner: Side | null; why: OverWhy } | null
  can: Can
  /** The newest events, for the screen to play. */
  log: Line[]
  /** Host epoch ms when every phone, playing at the table's pace, has shown the last event. */
  busyUntil: number
}

export type GameView = ChessView

export interface RoomPlayer {
  id: string
  name: string
  connected: boolean
}

export interface RoomView {
  code: string
  game: OnlineGameId
  you: string
  hostId: string
  players: RoomPlayer[]
  stage: 'lobby' | 'playing'
  view: GameView | null
  yourTurn: string | null
  now: number
}

// What the host's phone and the others say about the game: the options, the events
// (every change, in order) and each phone's view. A view stays under the relay's
// 16 KiB frame: keep it small. Nothing in Ludo is hidden, so every phone sees all.

import type { OnlineGameId } from './games'
import type { Colour, HouseRules, Level, Move, Progress } from './ludo'

export type BotLevel = Level
export const BOT_LEVELS: readonly BotLevel[] = ['easy', 'medium', 'hard']

/** Seconds a step may take in a room before it is played for the phone; 0 none. */
export type Clock = 0 | 15 | 30
export const CLOCKS: readonly Clock[] = [15, 30, 0]

export interface LudoOptions {
  rules: HouseRules
  clock: Clock
  /** Computer players in the seats no phone takes. */
  bots: number
  level: BotLevel
  /** One phone: the people passing it besides its owner. */
  local: number
  /** One phone: its owner's colour (the rest follow clockwise); null in a room. */
  colour: Colour | null
}

export type Step = 'roll' | 'move'

export type LudoEvent =
  /** The pawns are in their yards: `n` seats. */
  | { k: 'start'; n: number }
  /** A seat rolled; `sixes` counts this turn's sixes in a row, this one included. */
  | { k: 'roll'; seat: number; value: number; sixes: number }
  /** A pawn moved; `again`: the seat rolls again. */
  | { k: 'move'; seat: number; move: Move; again: boolean }
  /** No move: no pawn could, or the third six. */
  | { k: 'pass'; seat: number; why: 'none' | 'sixes' }
  | { k: 'turn'; seat: number }
  /** A seat's four pawns are home: its place. */
  | { k: 'done'; seat: number; place: number }
  /** A player left the game: their pawns leave the board. */
  | { k: 'out'; seat: number }
  | { k: 'over'; places: number[] }

export interface Line {
  n: number
  e: LudoEvent
}

export interface SeatView {
  id: string
  name: string
  colour: Colour
  /** The computer's level, or null for a person. */
  bot: BotLevel | null
  /** Played on the phone that runs the game, by someone passing it. */
  local: boolean
  connected: boolean
  /** Its place once finished (1 the winner), or null. */
  place: number | null
  /** Left the game. */
  out: boolean
  /** Turns started. */
  turns: number
  captures: number
}

/** What this phone may do now. */
export interface Can {
  roll: boolean
  /** The pawns it may move (one per choice that ends differently). */
  move: number[]
  /** Leave the game (in a room); start again (on one phone). */
  resign: boolean
}

export interface LudoView {
  game: 'ludo'
  phase: 'play' | 'over'
  options: LudoOptions
  /** This phone's own seat, or null watching. */
  you: number | null
  /** The seats this phone plays (its own, and on one phone the people passing it). */
  mine: number[]
  seats: SeatView[]
  pawns: Progress[][]
  turn: number
  step: Step
  /** The roll waiting for its move. */
  die: number | null
  /** Each seat's last roll, shown on its plate. */
  dice: (number | null)[]
  sixes: number
  /** When the step on turn is played for its phone (host epoch ms), or null. */
  deadline: number | null
  /** Seats in the order they finished, then the rest once it is over. */
  places: number[]
  can: Can
  log: Line[]
  /** Host epoch ms when every phone, playing at the table's pace, has shown the last event. */
  busyUntil: number
}

export type GameView = LudoView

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

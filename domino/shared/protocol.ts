// What the host's phone and the others say about the game: the options, the events
// (every change, in order) and each phone's view. A view stays under the relay's
// 16 KiB frame: keep it small. Hands are secret: each phone's view carries its own
// hands only, and its own copy of the log, with the others' tiles taken out.

import type { OnlineGameId } from './games'
import type { Chain, End, HouseRules, Level, Play, RoundResult, Target, Tile } from './domino'

export type BotLevel = Level
export const BOT_LEVELS: readonly BotLevel[] = ['easy', 'medium', 'hard']

/** Seconds a turn may take in a room before it is played for the phone; 0 none. */
export type Clock = 0 | 20 | 45
export const CLOCKS: readonly Clock[] = [20, 45, 0]

export interface DominoOptions {
  rules: HouseRules
  clock: Clock
  /** Computer players in the seats no phone takes. */
  bots: number
  level: BotLevel
  /** One phone: the people passing it besides its owner. */
  local: number
  /** A game on one phone (against the computer, or passed round), not a room. */
  onePhone: boolean
}

export type DominoEvent =
  /** The match begins: `n` seats. */
  | { k: 'start'; n: number; teams: boolean; target: Target }
  /** A round dealt. `hands` holds this phone's own hands (null for the rest); `lead` is the tile the leader must open with. */
  | { k: 'deal'; round: number; counts: number[]; boneyard: number; hands: (Tile[] | null)[]; leader: number; lead: Tile | null }
  | { k: 'turn'; seat: number }
  /** A tile laid: `tile` as it lies (the first: its left then its right number; on an arm: inner then outer). */
  | { k: 'play'; seat: number; tile: Tile; end: End; first: boolean }
  /** A tile from the boneyard; `tile` only on the phones that hold that hand. */
  | { k: 'draw'; seat: number; tile: Tile | null }
  /** No tile fits and none to draw: a knock on the table. */
  | { k: 'pass'; seat: number }
  /** The round is over: every hand shown, the points, each seat's score after it. */
  | { k: 'round'; result: RoundResult; scores: number[] }
  | { k: 'over'; places: number[] }

export interface Line {
  n: number
  e: DominoEvent
}

export interface SeatView {
  id: string
  name: string
  /** The computer's level, or null for a person. */
  bot: BotLevel | null
  /** Played on the phone that runs the game, by someone passing it. */
  local: boolean
  connected: boolean
  /** 0 or 1 in a game of teams, else null. */
  team: number | null
  /** Rounds this seat won. */
  wins: number
  /** Its rank once the match is over (1 the best), or null. */
  place: number | null
}

/** What this phone may do now. */
export interface Can {
  /** The plays on turn, when the turn is this phone's. */
  play: Play[]
  /** Say it is ready for the next round. */
  next: boolean
}

export interface DominoView {
  game: 'domino'
  phase: 'play' | 'round' | 'over'
  options: DominoOptions
  /** This phone's own seat, or null watching. */
  you: number | null
  /** The seats this phone plays (its own, and on one phone the people passing it). */
  mine: number[]
  seats: SeatView[]
  round: number
  chain: Chain
  /** The hands this phone may see (its own seats'); null for the rest. */
  hands: (Tile[] | null)[]
  /** Tiles in each hand. */
  counts: number[]
  boneyard: number
  turn: number
  /** The tile the round must open with, until it is laid. */
  lead: Tile | null
  /** Seats that knocked since they last laid a tile. */
  knocks: boolean[]
  /** Each seat's score (partners share theirs). */
  scores: number[]
  /** The last round's end, from the moment it ends until the next deal. */
  result: RoundResult | null
  /** Every round so far: who won it (null: nobody) and for how much. */
  history: { winner: number | null; points: number }[]
  /** Seats that said they are ready for the next round. */
  ready: number[]
  /** When the next round deals by itself (host epoch ms), between rounds. */
  nextAt: number | null
  /** When the turn is played for its phone (host epoch ms), or null. */
  deadline: number | null
  /** Seats from the best to the worst, once it is over. */
  places: number[]
  can: Can
  log: Line[]
  /** Host epoch ms when every phone, playing at the table's pace, has shown the last event. */
  busyUntil: number
}

export type GameView = DominoView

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

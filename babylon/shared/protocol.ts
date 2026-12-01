// What the host's phone and the others say about the game: the options, each
// phone's view of its own run, the race around it, and the events (every change
// of the run, in order) for the screen to play. A view is under the relay's
// 16 KiB frame: keep it small.

import type { OnlineGameId } from './games'
import type { Run, RunEvent, Stage, TrialIndex } from './run/types'

/** How many gates a room's race runs to. A run alone runs all eight, and on. */
export type GateCount = 3 | 5 | 8
export const GATE_COUNTS: readonly GateCount[] = [3, 5, 8]

export interface BabylonOptions {
  gates: GateCount
  /** A run on this phone alone: eight gates, and it may go on past them. */
  solo: boolean
}

export const DEFAULT_OPTIONS: BabylonOptions = { gates: 3, solo: false }

/** One event of a run, numbered so a phone plays each once. */
export interface Line {
  n: number
  e: RunEvent
}

/** A run as its player sees it: no seed, the draw pile's order hidden (`pile` is its cards, sorted). */
export type RunView = Omit<Run, 'seed' | 'draw' | 'luck'> & { pile: number[] }

/** Where one player of the race stands. */
export interface Racer {
  id: string
  name: string
  connected: boolean
  gate: number
  trial: TrialIndex
  stage: Stage
  /** Every point the run has scored. */
  points: number
  /** Its biggest single play. */
  best: number
  /** Trials passed (fought or slipped past): the race's order. */
  reach: number
  /** 1 the furthest. */
  rank: number
}

export interface BabylonView {
  game: 'babylon'
  phase: 'playing' | 'over'
  options: BabylonOptions
  /** This phone's player, or null watching. */
  you: string | null
  run: RunView | null
  /** The newest events of this phone's run, for the screen to play. */
  log: Line[]
  /** Everyone in the race, furthest first (just this phone alone). */
  racers: Racer[]
}

export type GameView = BabylonView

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

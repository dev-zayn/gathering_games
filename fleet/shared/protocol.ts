// What the host's phone and the other say about the battle: the options, the
// events (every change, in order) and each phone's view. A view is under the
// relay's 16 KiB frame: keep it small. A side's fleet goes only to its own phone.

import type { OnlineGameId } from './games'
import type { Known, Knowledge, Layout, Mode, Outcome, UnitId } from './fleet/types'

/** The computer's three officers, weakest first. */
export type BotLevel = 'easy' | 'medium' | 'hard'
export const BOT_LEVELS: readonly BotLevel[] = ['easy', 'medium', 'hard']

export interface FleetOptions {
  mode: Mode
  /** Who fires first in a room: the host, the guest, or a coin. */
  first: 'host' | 'guest' | 'random'
  /** Against the computer on this phone: its officer. */
  bot: { level: BotLevel } | null
}

export const DEFAULT_OPTIONS: FleetOptions = { mode: 'classic', first: 'random', bot: null }

/** A side: 0 or 1 (the room's seats; the computer is always 1). */
export type SideIx = 0 | 1

/** Why a battle ended. */
export type OverWhy = 'fleet' | 'resign' | 'away'

export type FleetEvent =
  /** The fleets are being laid out. */
  | { k: 'start' }
  /** A side's fleet is set. */
  | { k: 'ready'; side: SideIx }
  /** Both are set: the battle begins, and who fires first. */
  | { k: 'battle'; first: SideIx }
  /** One attack: who made it, what it found, the attacks left in the turn after it. */
  | { k: 'attack'; by: SideIx; outcome: Outcome; left: number }
  /** The turn passes. */
  | { k: 'turn'; side: SideIx }
  | { k: 'over'; winner: SideIx; why: OverWhy }

export interface Line {
  n: number
  e: FleetEvent
}

export interface Uses {
  salvo: number
  raid: number
  blast: number
}

export interface SideView {
  id: string
  name: string
  connected: boolean
  /** The computer's officer, or null for a person. */
  bot: BotLevel | null
  ready: boolean
  /** Its crafts sunk so far (everyone knows: a sinking is announced). */
  sunk: UnitId[]
  uses: Uses
  /** Attacks made so far. */
  attacks: number
}

/** What this phone may do now. */
export interface Can {
  ready: boolean
  attack: boolean
  resign: boolean
  /** The other is away long enough to claim the battle. */
  claim: boolean
}

export interface FleetView {
  game: 'fleet'
  phase: 'setup' | 'battle' | 'over'
  options: FleetOptions
  /** This phone's side, or null watching. */
  you: SideIx | null
  sides: [SideView, SideView]
  /** This phone's fleet, once set (null before, or watching). */
  fleet: Layout | null
  /** This phone's grid as the other's attacks have left it. */
  mine: Known[]
  /** What this phone knows of the other's grid. */
  theirs: Knowledge
  /** The other's whole fleet, once the battle is over. */
  reveal: Layout | null
  turn: SideIx | null
  /** Attacks left in the current turn, and whether its special is spent. */
  left: number
  specialUsed: boolean
  result: { winner: SideIx; why: OverWhy } | null
  can: Can
  log: Line[]
  /** Host epoch ms when every phone, playing at the table's pace, has shown the last event. */
  busyUntil: number
}

export type GameView = FleetView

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

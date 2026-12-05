// The game's state on the host's phone, and how it says what happened. Plain data
// that survives JSON (the host's page saves it), cloned per move.

import { bit, endsOf, type Chain, type RoundResult, type Tile } from '../../../shared/domino'
import type { BotLevel, DominoEvent, DominoOptions, Line } from '../../../shared/protocol'
import { eventMs } from '../../../shared/timing'

/** How many events a view carries: a few turns of four players. */
export const LOG_KEEP = 40
/** Rounds the slate remembers. */
export const HISTORY_KEEP = 30
/** A phone gone this long has its turn played for it, ms. */
export const AWAY_PLAY_MS = 5000
/** The computer's pause before it lays a tile, once the screens are done, ms. */
export const BOT_PAUSE = 650
/** In a room, the next round deals by itself this long after the last one's reveal, ms. */
export const NEXT_MS = 9000
/** Seats no phone of the room takes. */
export const BOT_PREFIX = 'bot:'
export const LOCAL_PREFIX = 'local:'

export interface SeatState {
  id: string
  bot: BotLevel | null
  /** Played on the phone that runs the game, by someone passing it. */
  local: boolean
}

export interface DominoState {
  options: DominoOptions
  seats: SeatState[]
  names: Record<string, string>
  phase: 'play' | 'round' | 'over'
  round: number
  hands: Tile[][]
  boneyard: Tile[]
  chain: Chain
  turn: number
  /** The tile the round must open with, until it is laid. */
  lead: Tile | null
  /** Knocks in a row. */
  passes: number
  knocks: boolean[]
  /** Per seat, a bit for each number it showed it does not hold (by drawing or knocking). */
  lacks: number[]
  scores: number[]
  wins: number[]
  result: RoundResult | null
  history: { winner: number | null; points: number }[]
  ready: number[]
  nextAt: number | null
  places: number[]
  /** When the turn is played for a person on the clock (host epoch ms). */
  deadline: number | null
  /** When the computer (or a stand-in for a phone gone) lays its tile. */
  botAt: number
  /** Since when each absent person has been gone (host epoch ms). */
  away: Record<string, number>
  /** Every event in full; each phone's view takes out what is not its own (view.ts). */
  log: Line[]
  n: number
  busyUntil: number
}

export const isBot = (id: string): boolean => id.startsWith(BOT_PREFIX)
export const isPerson = (id: string): boolean => !isBot(id) && !id.startsWith(LOCAL_PREFIX)

/** One phone, passed round (or alone against the computer): no room, no clock. */
export const onePhone = (s: DominoState): boolean => s.options.onePhone

/** Teams only when four sit. */
export const teamsOn = (s: DominoState): boolean => s.options.rules.teams && s.seats.length === 4

export const partnerOf = (s: DominoState, seat: number): number | null => (teamsOn(s) ? (seat + 2) % 4 : null)

/** The bits of the chain's two open numbers. */
export function endBits(c: Chain): number {
  const ends = endsOf(c)
  return ends ? bit(ends.left) | bit(ends.right) : 0
}

/** Says an event: into the log, and onto the table's clock of what every phone is still showing. */
export function say(s: DominoState, e: DominoEvent, now: number): void {
  s.n += 1
  s.log.push({ n: s.n, e })
  if (s.log.length > LOG_KEEP) s.log.splice(0, s.log.length - LOG_KEEP)
  s.busyUntil = Math.max(s.busyUntil, now) + eventMs(e)
}

/** The seat on turn is the computer's to play (a bot), or a person's that the clock may play. */
export function arm(s: DominoState): void {
  const seat = s.seats[s.turn]
  if (!seat || s.phase !== 'play') return
  s.botAt = s.busyUntil + BOT_PAUSE
  s.deadline = isPerson(seat.id) && !onePhone(s) && s.options.clock > 0 ? s.busyUntil + s.options.clock * 1000 : null
}

// The game's state on the host's phone, and how it says what happened. Plain data
// that survives JSON (the host's page saves it), cloned per move.

import type { Board, Colour, Progress } from '../../../shared/ludo'
import type { BotLevel, Line, LudoEvent, LudoOptions, Step } from '../../../shared/protocol'
import { eventMs } from '../../../shared/timing'

/** How many events a view carries: a few turns of four players. */
export const LOG_KEEP = 40
/** A phone gone this long has its step played for it, ms. */
export const AWAY_PLAY_MS = 5000
/** The computer's pause before a roll and before a move, once the screens are done, ms. */
export const BOT_ROLL_PAUSE = 450
export const BOT_MOVE_PAUSE = 380
/** Seats no phone of the room takes. */
export const BOT_PREFIX = 'bot:'
export const LOCAL_PREFIX = 'local:'

export interface SeatState {
  id: string
  colour: Colour
  bot: BotLevel | null
  /** Played on the phone that runs the game, by someone passing it. */
  local: boolean
}

export interface LudoState {
  options: LudoOptions
  seats: SeatState[]
  names: Record<string, string>
  pawns: Progress[][]
  phase: 'play' | 'over'
  turn: number
  step: Step
  die: number | null
  dice: (number | null)[]
  sixes: number
  places: number[]
  out: boolean[]
  turns: number[]
  captures: number[]
  /** When the step on turn is played for a person on the clock (host epoch ms). */
  deadline: number | null
  /** When the computer (or a stand-in for a phone gone) takes the next step. */
  botAt: number
  /** Since when each absent person has been gone (host epoch ms). */
  away: Record<string, number>
  log: Line[]
  n: number
  busyUntil: number
}

export const isBot = (id: string): boolean => id.startsWith(BOT_PREFIX)
export const isPerson = (id: string): boolean => !isBot(id) && !id.startsWith(LOCAL_PREFIX)

/** One phone, passed round (or alone against the computer): no room, no clock. */
export const onePhone = (s: LudoState): boolean => s.options.colour !== null

/** The rules' picture of the board. */
export const boardOf = (s: LudoState): Board => ({
  colours: s.seats.map((x) => x.colour),
  pawns: s.pawns,
  playing: s.out.map((o) => !o),
})

/** Still racing: not finished, not gone. */
export const racing = (s: LudoState, seat: number): boolean => !s.out[seat] && !s.places.includes(seat)

/** Says an event: into the log, and onto the table's clock of what every phone is still showing. */
export function say(s: LudoState, e: LudoEvent, now: number): void {
  s.n += 1
  s.log.push({ n: s.n, e })
  if (s.log.length > LOG_KEEP) s.log.splice(0, s.log.length - LOG_KEEP)
  s.busyUntil = Math.max(s.busyUntil, now) + eventMs(e)
}

/** The seat on turn is the computer's to play (a bot), or a person's that the clock may play. */
export function arm(s: LudoState): void {
  const seat = s.seats[s.turn]
  if (!seat || s.phase !== 'play') return
  s.botAt = s.busyUntil + (s.step === 'roll' ? BOT_ROLL_PAUSE : BOT_MOVE_PAUSE)
  s.deadline = isPerson(seat.id) && !onePhone(s) && s.options.clock > 0 ? s.busyUntil + s.options.clock * 1000 : null
}

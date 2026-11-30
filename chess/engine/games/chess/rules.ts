// The game's state on the host's phone, and how it says what happened. Plain
// data that survives JSON (the host's page saves it), cloned per move.

import type { Side } from '../../../shared/chess/types'
import { eventMs } from '../../../shared/timing'
import type { BotLevel, ChessEvent, ChessOptions, Line, OverWhy } from '../../../shared/protocol'

/** Seat ids that are no phone of the room. */
export const BOT_ID = 'bot:1'
export const LOCAL_ID = 'local:2'

/** How many events a view carries: enough for a page a few moves behind. */
export const LOG_KEEP = 24
/** A phone gone this long lets the other claim the game, ms. */
export const AWAY_CLAIM_MS = 60_000

export interface MoveRec {
  uci: string
  san: string
  from: number
  to: number
}

export interface ChessState {
  options: ChessOptions
  /** The players' ids by side. */
  white: string
  black: string
  names: Record<string, string>
  bot: BotLevel | null
  /** The position after every ply: `fens[0]` the start. */
  fens: string[]
  /** What threefold repetition compares, one per position. */
  keys: string[]
  moves: MoveRec[]
  phase: 'play' | 'over'
  result: { winner: Side | null; why: OverWhy } | null
  /** ms left each; `since` is when the side to move's clock began counting (null: stopped). */
  clock: { w: number; b: number; since: number | null } | null
  offer: Side | null
  /** Since when each absent human has been gone (host epoch ms). */
  away: Record<string, number>
  /** The absent whose claim has ripened and been shown: the clock need not wake for them again. */
  awayRung: string[]
  /** When the computer may move (host epoch ms): after the screens have shown the last move. */
  botAt: number
  log: Line[]
  n: number
  busyUntil: number
}

export const other = (s: Side): Side => (s === 'w' ? 'b' : 'w')

export const idOf = (s: ChessState, side: Side): string => (side === 'w' ? s.white : s.black)

export const sideOf = (s: ChessState, id: string): Side | null => (id === s.white ? 'w' : id === s.black ? 'b' : null)

export const fenOf = (s: ChessState): string => s.fens[s.fens.length - 1] ?? s.fens[0] ?? ''

/** Whose turn, by the position. */
export const turnOf = (s: ChessState): Side => (fenOf(s).split(' ')[1] === 'b' ? 'b' : 'w')

export const isHuman = (id: string): boolean => id !== BOT_ID && id !== LOCAL_ID

/** Says an event: into the log, and onto the table's clock of what every phone is still showing. */
export function say(s: ChessState, e: ChessEvent, now: number): void {
  s.n += 1
  s.log.push({ n: s.n, e })
  if (s.log.length > LOG_KEEP) s.log.splice(0, s.log.length - LOG_KEEP)
  s.busyUntil = Math.max(s.busyUntil, now) + eventMs(e)
}

export function end(s: ChessState, winner: Side | null, why: OverWhy, now: number): void {
  if (s.phase === 'over') return
  s.phase = 'over'
  s.result = { winner, why }
  s.offer = null
  if (s.clock) s.clock.since = null
  say(s, { k: 'over', winner, why }, now)
}

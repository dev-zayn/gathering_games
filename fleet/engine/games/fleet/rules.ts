// The battle's state on the host's phone, and how it says what happened. Plain
// data that survives JSON (the host's page saves it), cloned per move.

import type { Knowledge, Layout } from '../../../shared/fleet/types'
import type { BotLevel, FleetEvent, FleetOptions, Line, OverWhy, SideIx, Uses } from '../../../shared/protocol'
import { eventMs } from '../../../shared/timing'

/** The computer's seat: no phone of the room. */
export const BOT_ID = 'bot:1'

/** How many events a view carries: enough for a page a few attacks behind. */
export const LOG_KEEP = 24
/** A phone gone this long lets the other claim the battle, ms. */
export const AWAY_CLAIM_MS = 60_000
/** The computer's pause after the screens have shown the last attack, ms. */
export const BOT_PAUSE = 650

export interface FleetState {
  options: FleetOptions
  /** The two sides' ids: 0 the host (or this phone alone), 1 the guest (or the computer). */
  ids: [string, string]
  names: Record<string, string>
  bot: BotLevel | null
  layouts: [Layout | null, Layout | null]
  ready: [boolean, boolean]
  /** The cells struck on each side's grid (by the other). */
  struck: [boolean[], boolean[]]
  /** What each side knows of the other's grid. */
  know: [Knowledge, Knowledge]
  uses: [Uses, Uses]
  attacks: [number, number]
  phase: 'setup' | 'battle' | 'over'
  turn: SideIx
  /** Attacks left in this turn, and whether its one special is spent. */
  left: number
  specialUsed: boolean
  result: { winner: SideIx; why: OverWhy } | null
  /** Since when each absent person has been gone (host epoch ms), and whose claim has been shown. */
  away: Record<string, number>
  awayRung: string[]
  /** When the computer may make its next attack (host epoch ms). */
  botAt: number
  log: Line[]
  n: number
  busyUntil: number
}

export const other = (s: SideIx): SideIx => (s === 0 ? 1 : 0)

export const sideOf = (s: FleetState, id: string): SideIx | null => (id === s.ids[0] ? 0 : id === s.ids[1] ? 1 : null)

export const isHuman = (id: string): boolean => id !== BOT_ID

/** Attacks per turn: one in the classic game, three in the advanced. */
export const perTurn = (s: FleetState): number => (s.options.mode === 'advanced' ? 3 : 1)

/** Says an event: into the log, and onto the table's clock of what every phone is still showing. */
export function say(s: FleetState, e: FleetEvent, now: number): void {
  s.n += 1
  s.log.push({ n: s.n, e })
  if (s.log.length > LOG_KEEP) s.log.splice(0, s.log.length - LOG_KEEP)
  s.busyUntil = Math.max(s.busyUntil, now) + eventMs(e)
}

export function end(s: FleetState, winner: SideIx, why: OverWhy, now: number): void {
  if (s.phase === 'over') return
  s.phase = 'over'
  s.result = { winner, why }
  say(s, { k: 'over', winner, why }, now)
}

/** The computer's next attack waits for the screens, then its pause. */
export function armBot(s: FleetState): void {
  s.botAt = s.busyUntil + BOT_PAUSE
}

// The game: its id and how many may play. Keep in step with the engine in
// engine/games/ and the card in src/features/fleet/data/game.ts.

import type { FleetOptions } from './protocol'

export type OnlineGameId = 'fleet'

export const ONLINE_GAMES: readonly OnlineGameId[] = ['fleet']

// Two commanders: two phones in a room, or one phone against the computer.
export const PLAYER_LIMITS: Record<OnlineGameId, { min: number; max: number }> = {
  fleet: { min: 2, max: 2 },
}

/** Seats taken by no phone of the room: the computer. */
export const extraSeats = (o: FleetOptions): number => (o.bot ? 1 : 0)

export const isOnlineGame = (v: unknown): v is OnlineGameId =>
  typeof v === 'string' && (ONLINE_GAMES as readonly string[]).includes(v)

/** Longest player name — it has to fit on a phone across the table. */
export const MAX_NAME = 16

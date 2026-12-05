// The game: its id and how many may play. Keep in step with the engine in
// engine/games/ and the card in src/features/ludo/data/game.ts.

import type { LudoOptions } from './protocol'

export type OnlineGameId = 'ludo'

export const ONLINE_GAMES: readonly OnlineGameId[] = ['ludo']

// Two to four colours: phones in a room, the computer in the seats left.
export const PLAYER_LIMITS: Record<OnlineGameId, { min: number; max: number }> = {
  ludo: { min: 2, max: 4 },
}

/** Seats taken by no phone of the room: the computer, and on one phone the people passing it. */
export const extraSeats = (o: LudoOptions): number => o.bots + o.local

export const isOnlineGame = (v: unknown): v is OnlineGameId =>
  typeof v === 'string' && (ONLINE_GAMES as readonly string[]).includes(v)

/** Longest player name — it has to fit on a phone across the table. */
export const MAX_NAME = 16

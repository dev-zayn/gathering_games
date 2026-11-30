// The game: its id and how many may play. Keep in step with the engine in
// engine/games/ and the card in src/features/chess/data/game.ts.

import type { ChessOptions } from './protocol'

export type OnlineGameId = 'chess'

export const ONLINE_GAMES: readonly OnlineGameId[] = ['chess']

// Two sides: two phones in a room, or one phone against the computer or passed between two.
export const PLAYER_LIMITS: Record<OnlineGameId, { min: number; max: number }> = {
  chess: { min: 2, max: 2 },
}

/** Seats taken by no phone of the room: the computer, or the second player on a shared phone. */
export const extraSeats = (o: ChessOptions): number => (o.bot || o.local ? 1 : 0)

export const isOnlineGame = (v: unknown): v is OnlineGameId =>
  typeof v === 'string' && (ONLINE_GAMES as readonly string[]).includes(v)

/** Longest player name — it has to fit on a phone across the table. */
export const MAX_NAME = 16

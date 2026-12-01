// The game: its id and how many may play. Keep in step with the engine in
// engine/games/ and the card in src/features/babylon/data/game.ts.

export type OnlineGameId = 'babylon'

export const ONLINE_GAMES: readonly OnlineGameId[] = ['babylon']

// A race in a room seats 2 to 8 (the manifest's room); a run on this phone alone is
// the same table over one player.
export const PLAYER_LIMITS: Record<OnlineGameId, { min: number; max: number }> = {
  babylon: { min: 1, max: 8 },
}

export const isOnlineGame = (v: unknown): v is OnlineGameId =>
  typeof v === 'string' && (ONLINE_GAMES as readonly string[]).includes(v)

/** Longest player name — it has to fit on a phone across the table. */
export const MAX_NAME = 16

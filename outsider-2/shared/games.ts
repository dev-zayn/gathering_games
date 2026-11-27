// The game: its id and how many may play. Keep in step with the engine in
// engine/games/, the manifest's `room.players` and the card in
// src/features/salfa/data/game.ts.

export type OnlineGameId = 'salfa'

export const ONLINE_GAMES: readonly OnlineGameId[] = ['salfa']

// Three at least (two insiders can't out a liar between them); twelve faces round the rug.
export const PLAYER_LIMITS: Record<OnlineGameId, { min: number; max: number }> = {
  salfa: { min: 3, max: 12 },
}

export const isOnlineGame = (v: unknown): v is OnlineGameId =>
  typeof v === 'string' && (ONLINE_GAMES as readonly string[]).includes(v)

/** Longest player name — it has to fit on a phone across the table. */
export const MAX_NAME = 16

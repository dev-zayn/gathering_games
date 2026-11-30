// The single source of truth for this game's browser-storage keys. The
// fixtures serve every game from one origin, so each key names its game.
// Bump the version suffix when a stored shape changes incompatibly.

/** localStorage — persists across sessions. */
export const StorageKeys = {
  /** The last set-up picked in a lobby or at the door. */
  options: 'arcade.chess.options.v1',
  /** A game on this phone alone, to carry on later. */
  solo: 'arcade.chess.solo.v1',
  /** The game's own sounds on or off. */
  sound: 'arcade.chess.sound.v1',
  /** Coordinates on the board's edge, and other small likes. */
  prefs: 'arcade.chess.prefs.v1',
} as const

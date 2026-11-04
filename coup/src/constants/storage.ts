// The single source of truth for this game's browser-storage keys. The
// fixtures serve every game from one origin, so each key names its game.
// Bump the version suffix when a stored shape changes incompatibly.

/** localStorage — persists across sessions. */
export const StorageKeys = {
  /** The last set-up picked: games to win, the fifth character. */
  options: 'arcade.coup.options.v1',
  /** This phone's cards drawn face down, for a table where others can see the screen. */
  veiled: 'arcade.coup.veiled.v1',
} as const

// The single source of truth for this game's browser-storage keys. The
// fixtures serve every game from one origin, so each key names its game.
// Bump the version suffix when a stored shape changes incompatibly.

/** localStorage — persists across sessions. */
export const StorageKeys = {
  /** بقت وحدة!: the host's last setup (hands to play, the count, the house rule). */
  unoOptions: 'arcade.giant-uno.options.v1',
  /** بقت وحدة! against the computer: the last setup (computer players, hands, the house rule). */
  soloSetup: 'arcade.giant-uno.solo.v1',
  /** The best hand this phone has won against the computer, in points. */
  soloBest: 'arcade.giant-uno.best.v1',
} as const

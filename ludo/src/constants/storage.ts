// The single source of truth for this game's browser-storage keys. The
// fixtures serve every game from one origin, so each key names its game.
// Bump the version suffix when a stored shape changes incompatibly.

/** localStorage — persists across sessions. */
export const StorageKeys = {
  /** The last set-up picked in a lobby or at the door. */
  options: 'arcade.ludo.options.v1',
  /** A game on this phone (against the computer, or passed round), to carry on later. */
  solo: 'arcade.ludo.solo.v1',
  /** The game's own sounds on or off. */
  sound: 'arcade.ludo.sound.v1',
  /** This phone's bests against the computer. */
  bests: 'arcade.ludo.bests.v1',
} as const

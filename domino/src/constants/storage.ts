// The single source of truth for this game's browser-storage keys. The
// fixtures serve every game from one origin, so each key names its game.
// Bump the version suffix when a stored shape changes incompatibly.

/** localStorage — persists across sessions. */
export const StorageKeys = {
  /** The last set-up picked in a lobby or at the door. */
  options: 'arcade.domino.options.v2',
  /** A match on this phone (against the computer, or passed round), to carry on later. */
  solo: 'arcade.domino.solo.v2',
  /** The game's own sounds on or off. */
  sound: 'arcade.domino.sound.v1',
  /** Matches this phone won against the computer, per level. */
  bests: 'arcade.domino.wins.v1',
} as const

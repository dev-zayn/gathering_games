// The single source of truth for this game's browser-storage keys. The
// fixtures serve every game from one origin, so each key names its game.
// Bump the version suffix when a stored shape changes incompatibly.

/** localStorage — persists across sessions. */
export const StorageKeys = {
  /** The last set-up picked in a lobby. */
  options: 'arcade.golden-hand.options.v1',
  /** A run on this phone alone, to carry on later. */
  solo: 'arcade.golden-hand.solo.v1',
  /** The game's own sounds on or off. */
  sound: 'arcade.golden-hand.sound.v1',
  /** Small likes: how the hand is sorted, the count's speed. */
  prefs: 'arcade.golden-hand.prefs.v1',
  /** This phone's bests: the furthest trial, the biggest play. */
  bests: 'arcade.golden-hand.bests.v1',
} as const

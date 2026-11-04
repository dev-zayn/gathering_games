// The single source of truth for this game's browser-storage keys. The
// fixtures serve every game from one origin, so each key names its game.
// Bump the version suffix when a stored shape changes incompatibly.

/** localStorage — persists across sessions. */
export const StorageKeys = {
  /** The last set-up picked in a lobby. */
  options: 'arcade.monopoly.options.v1',
  /** A game against the computer, to carry on later. */
  solo: 'arcade.monopoly.solo.v1',
  /** This phone struggled with the full show once: it starts in the lite one. */
  lite: 'arcade.monopoly.lite.v1',
  /** The game's own sounds on or off. */
  sound: 'arcade.monopoly.sound.v1',
} as const

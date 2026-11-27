// The single source of truth for this game's browser-storage keys. Every game
// on ga3da.fun is served from one origin, so each key names its game. Bump the
// version suffix when a stored shape changes incompatibly.

/** localStorage — persists across sessions. */
export const StorageKeys = {
  /** The host's set-up: categories switched on, the group's own, how to ask, how long. */
  setup: 'arcade.salfa.setup.v1',
  /** The game's own sounds on or off. */
  sound: 'arcade.salfa.sound.v1',
} as const

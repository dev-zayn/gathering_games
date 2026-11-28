// The single source of truth for this game's browser-storage keys. The
// fixtures serve every game from one origin, so each key names its game.
// Bump the version suffix when a stored shape changes incompatibly.

/** localStorage — persists across sessions. */
export const StorageKeys = {
  /** لگطها: the mini-game the host last picked. */
  spotOptions: 'arcade.spot-it.options.v1',
  /** ضد الساعة: this phone's best time, `{ best: ms | null }`. */
  sprintBest: 'arcade.spot-it.sprint.v1',
} as const

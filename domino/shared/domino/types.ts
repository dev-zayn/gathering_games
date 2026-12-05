// The domino's pieces as plain data (safe to JSON, sent to every phone).

/** A tile: its two numbers, 0 to 6, in the order it lies or is held. */
export type Tile = [number, number]

/** The chain's two arms: the first tile laid sits in the middle, the arms grow out of it. */
export type End = 'left' | 'right'

/**
 * The tiles on the table. `first` is the first tile laid, as it lies (its left number, its
 * right number); each arm runs from the middle outward, every tile turned [inner, outer]: its
 * inner number touches the tile before it, its outer number is the arm's open end.
 */
export interface Chain {
  first: Tile | null
  left: Tile[]
  right: Tile[]
}

/** A move: a tile from the hand onto an arm (the first tile of a round goes in the middle, whatever `end`). */
export interface Play {
  tile: Tile
  end: End
}

/** «سحب»: who cannot play draws from the boneyard; «بلوك»: no boneyard to draw from, who cannot play passes. */
export type Kind = 'draw' | 'block'

/** Points that win the match; 0 is a single round. */
export type Target = 0 | 50 | 100 | 150

export interface HouseRules {
  kind: Kind
  target: Target
  /** Four players as two teams, partners opposite. Ignored unless four sit. */
  teams: boolean
}

export type Level = 'easy' | 'medium' | 'hard'

/** How a round ended: someone went out, or nobody could play. */
export interface RoundResult {
  /** The seat that went out, or held the fewest pips when it blocked; null when the fewest were tied. */
  winner: number | null
  blocked: boolean
  /** What the winner (or their team) scored. */
  points: number
  /** Every hand as it ended, shown to all. */
  hands: Tile[][]
  /** The pips left in each hand. */
  pips: number[]
}

// Ludo's words: colours, pawns, progress, the house rules, a move.

/** 0 red, 1 green, 2 yellow, 3 blue: clockwise from the top left. */
export type Colour = 0 | 1 | 2 | 3
export const COLOURS: readonly Colour[] = [0, 1, 2, 3]

/** A pawn's progress from its start square: −1 the yard, 0–50 the track, 51–55 the home column, 56 home. */
export type Progress = number

export const PAWNS = 4

export interface HouseRules {
  /** A capture earns another roll. */
  captureBonus: boolean
  /** A pawn brought home earns another roll. */
  homeBonus: boolean
  /** Two of a colour on a track square block the others. */
  blocks: boolean
  /** Play on for every place, not just the winner. */
  playOn: boolean
}

export const DEFAULT_RULES: HouseRules = { captureBonus: true, homeBonus: true, blocks: false, playOn: false }

/** A pawn sent back to its yard. */
export interface Capture {
  /** The seat it belongs to. */
  seat: number
  pawn: number
  /** Where it stood. */
  from: Progress
}

/** One pawn moved by one roll, and what it did. */
export interface Move {
  pawn: number
  from: Progress
  to: Progress
  captured: Capture[]
}

/** The board as the rules see it: each seat's colour and its four pawns. */
export interface Board {
  colours: readonly Colour[]
  pawns: readonly (readonly Progress[])[]
  /** Seats still in the game (a player who left has none on the board). */
  playing: readonly boolean[]
}

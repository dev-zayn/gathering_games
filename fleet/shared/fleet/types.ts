// The battle's contract: the grid, the five crafts, a fleet's layout, the attacks
// and what each finds. Pure data, JSON-safe. RULES.md says what every rule is;
// `index.ts` is the public API over it.

/** The grid is 9 × 9: rows A–I, columns 1–9. */
export const SIZE = 9
export const CELLS = SIZE * SIZE

/** A cell: row × 9 + column, from 0 (A1) to 80 (I9). */
export type Cell = number

export type UnitId = 'battleship' | 'attackPlane' | 'spyPlane' | 'fighter' | 'tank'

/** The fleet, biggest first; a craft's length is the hits that sink it. */
export const UNIT_IDS: readonly UnitId[] = ['battleship', 'attackPlane', 'spyPlane', 'fighter', 'tank']
export const UNIT_LENGTH: Readonly<Record<UnitId, number>> = { battleship: 5, attackPlane: 4, spyPlane: 3, fighter: 3, tank: 2 }

/** `h` runs along a row (left to right from `cell`), `v` down a column (from `cell`). */
export type Dir = 'h' | 'v'

/** One craft on the grid: its first cell (the left or top end) and which way it lies. */
export interface Placement {
  unit: UnitId
  cell: Cell
  dir: Dir
}

/** A whole fleet: each of the five crafts once. */
export type Layout = Placement[]

export type Mode = 'classic' | 'advanced'

/**
 * `shot` one cell; `salvo` the battleship's X (the cell and its four diagonals);
 * `raid` the attack plane's run along a row or column from an edge cell until it finds a
 * craft; `blast` the tank's 2 × 2 (the cell is the top-left); `scan` a 3 × 3 search
 * around the cell that says only whether anything is there.
 */
export type Weapon = 'shot' | 'salvo' | 'raid' | 'blast' | 'scan'
export type Special = Exclude<Weapon, 'shot'>

/** Which craft carries each special weapon (the scan needs any craft afloat). */
export const SPECIAL_UNIT: Readonly<Record<Exclude<Special, 'scan'>, UnitId>> = { salvo: 'battleship', raid: 'attackPlane', blast: 'tank' }

/** Uses per game; the scan has no limit. */
export const SPECIAL_USES: Readonly<Record<Exclude<Special, 'scan'>, number>> = { salvo: 2, raid: 2, blast: 4 }

export interface Attack {
  weapon: Weapon
  cell: Cell
  /** A raid's way: `h` along the cell's row, `v` down its column (away from the edge it starts on). */
  dir?: Dir
}

/** A cell struck by an attack, and what was there. */
export interface Strike {
  cell: Cell
  hit: boolean
}

/** What an attack found, in the order it found it. */
export interface Outcome {
  attack: Attack
  /** The cells struck (a raid: up to and including the first hit). A scan strikes nothing. */
  strikes: Strike[]
  /** Crafts this attack sank, with the cells they lay on (revealed to the attacker). */
  sunk: { unit: UnitId; cells: Cell[] }[]
  /** A scan: whether a craft lies in its 3 × 3, and the 3 × 3's cells on the grid. */
  scan?: { found: boolean; cells: Cell[] }
}

/** What an attacker knows of one cell of the other's grid. */
export type Known = 'unknown' | 'miss' | 'hit' | 'sunk'

/**
 * Everything an attacker knows of the other's grid: each cell, the scans that found
 * something (their cells), and the crafts sunk so far. All the computer may look at.
 */
export interface Knowledge {
  cells: Known[]
  /** 3 × 3 areas a scan said hold at least one craft (cells not yet struck). */
  found: Cell[][]
  sunk: UnitId[]
}

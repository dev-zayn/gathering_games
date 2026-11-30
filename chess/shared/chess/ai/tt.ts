// The transposition table: what the search learned about a position, kept by
// Zobrist hash, so a position reached by another move order (or again in the
// next, deeper iteration) is not searched from scratch. Typed arrays, fixed
// size, one per module: a phone allocates it once.

export const TT_EXACT = 1
/** The score is a lower bound (the search failed high). */
export const TT_LOWER = 2
/** The score is an upper bound (the search failed low). */
export const TT_UPPER = 3

export class TranspositionTable {
  readonly mask: number
  readonly keys: Int32Array
  readonly moves: Int32Array
  readonly scores: Int16Array
  readonly depths: Int8Array
  readonly flags: Uint8Array

  constructor(bits: number) {
    const size = 1 << bits
    this.mask = size - 1
    this.keys = new Int32Array(size)
    this.moves = new Int32Array(size)
    this.scores = new Int16Array(size)
    this.depths = new Int8Array(size)
    this.flags = new Uint8Array(size)
  }

  clear(): void {
    this.flags.fill(0)
  }

  /** The slot holding this position, or -1. */
  probe(lo: number, hi: number): number {
    const i = lo & this.mask
    return this.flags[i] !== 0 && this.keys[i] === hi ? i : -1
  }

  /** Keeps the deeper result for the same position; a different position always takes the slot. */
  store(lo: number, hi: number, depth: number, score: number, flag: number, move: number): void {
    const i = lo & this.mask
    if (this.flags[i] !== 0 && this.keys[i] === hi && (this.depths[i] ?? 0) > depth) return
    this.keys[i] = hi
    this.moves[i] = move
    this.scores[i] = score
    this.depths[i] = Math.min(depth, 127)
    this.flags[i] = flag
  }
}

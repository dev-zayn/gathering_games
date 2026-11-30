// This phone's own move, shown the instant the finger lets go: the host's
// answer comes a moment later, and the director then knows not to play it
// again (`take`). A dropped piece lands where the finger left it, no glide.

let pending: string | null = null
let instant: number | null = null

export const optimistic = {
  /** A move this phone has already put on its board. */
  mark(uci: string, droppedId: number | null): void {
    pending = uci
    instant = droppedId
  },
  /** Whether this move was already shown here: once. */
  take(uci: string): boolean {
    if (pending !== uci) return false
    pending = null
    return true
  },
  /** The piece that was dropped by hand: it does not glide to its square. */
  instantId: (): number | null => instant,
  clearInstant(): void {
    instant = null
  },
  reset(): void {
    pending = null
    instant = null
  },
}

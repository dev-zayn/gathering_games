import type { PieceType, Side } from '@shared/chess/types'
import type { ShownPiece } from '@shared/shown'

const SET: Readonly<Record<PieceType, number>> = { p: 8, n: 2, b: 2, r: 2, q: 1, k: 1 }
const WORTH: Readonly<Record<PieceType, number>> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }
const ORDER: readonly PieceType[] = ['q', 'r', 'b', 'n', 'p']

/** What each side has taken from the other (pieces gone from the other's box), biggest first, and who leads in material. */
export function capturedOf(pieces: readonly ShownPiece[]): { by: Record<Side, PieceType[]>; lead: Record<Side, number> } {
  const count = (color: Side, type: PieceType) => pieces.filter((p) => p.color === color && p.type === type).length
  const lost = (color: Side) => {
    // A pawn crowned is not a pawn taken: each piece over the box's set came from one.
    const crowned = ORDER.reduce((n, t) => (t === 'p' ? n : n + Math.max(0, count(color, t) - SET[t])), 0)
    return ORDER.flatMap((t) => {
      const gone = Math.max(0, SET[t] - count(color, t)) - (t === 'p' ? crowned : 0)
      return Array.from({ length: Math.max(0, gone) }, () => t)
    })
  }
  const worth = (color: Side) => pieces.filter((p) => p.color === color).reduce((sum, p) => sum + WORTH[p.type], 0)
  const diff = worth('w') - worth('b')
  return { by: { w: lost('b'), b: lost('w') }, lead: { w: Math.max(0, diff), b: Math.max(0, -diff) } }
}

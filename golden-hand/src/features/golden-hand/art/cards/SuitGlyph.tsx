import type { Suit } from '@shared/run/types'
import { PixelSprite } from '../PixelSprite'
import { BIG, INK } from './glyphs'

const ROWS = new Map<Suit, readonly string[]>()

/** A suit's mark in its ink, 9 × 9 pixels: hearts and diamonds ruby, clubs and spades ink. */
export function SuitGlyph({ suit, className }: { suit: Suit; className?: string }) {
  let rows = ROWS.get(suit)
  if (!rows) {
    const { ink, lit } = INK[suit]
    rows = BIG[suit].map((r) => r.replaceAll('#', ink).replaceAll('R', lit))
    ROWS.set(suit, rows)
  }
  return <PixelSprite rows={rows} className={className} />
}

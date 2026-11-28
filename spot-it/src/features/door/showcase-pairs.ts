import { CARDS, common, symbolsOf } from '@engine/games/spot-it/deck'
import type { SpotCard } from '@shared/protocol'
import { layoutOf } from '@/features/spot-it/lib/layout'

/** One picture of the door's showcase: two cards, the symbol they share, and where it sits on each. */
export interface ShowPair {
  a: SpotCard
  b: SpotCard
  shared: number
  seed: number
  /** Where the shared symbol sits on each card, in % of the card. */
  onA: { x: number; y: number }
  onB: { x: number; y: number }
}

const card = (id: number): SpotCard => ({ id, symbols: [...symbolsOf(id)], at: 0 })

/** The `n`th pair the door deals: two cards a fixed stride apart in the deck, so every pair is new for a while. */
export function showPair(n: number): ShowPair {
  const total = CARDS.length
  const i = (n * 23 + 5) % total
  const j = (i + 1 + ((n * 11) % (total - 1))) % total
  const a = card(i)
  const b = card(j === i ? (i + 1) % total : j)
  const shared = common(a.id, b.id) ?? a.symbols[0] ?? 0
  const seed = 1000 + n
  const at = (c: SpotCard) => {
    const p = layoutOf(c, seed).find((q) => q.symbol === shared)
    return p ? { x: p.x, y: p.y } : { x: 50, y: 50 }
  }
  return { a, b, shared, seed, onA: at(a), onB: at(b) }
}

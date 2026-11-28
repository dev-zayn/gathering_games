import type { Ctx } from '@engine/engine'
import { giantUno } from '@engine/games/giant-uno'
import type { State } from '@engine/games/giant-uno/rules'
import { DECK } from '@shared/data/deck'
import type { UnoColor, UnoKind, UnoOptions } from '@shared/protocol'

// What the engine's tests share: a table of n players p0…, a card by what
// it is, a hand set up card by card, and the 108 counted.

export const ONE: UnoOptions = { target: 0, scoring: 'winner', house: 'again' }

export function ctxOf(n: number, now = 1_000_000): Ctx {
  const ids = Array.from({ length: n }, (_, i) => `p${String(i)}`)
  return { ids, names: Object.fromEntries(ids.map((id) => [id, id.toUpperCase()])), connected: new Set(ids), hostId: 'p0', now }
}

/** A card of this kind and colour (the first one in the deck). */
export function find(kind: UnoKind, color: UnoColor | null = null, value: number | null = null): number {
  const card = DECK.find((c) => c.kind === kind && c.color === color && (value === null || c.value === value))
  if (!card) throw new Error(`no ${kind}`)
  return card.id
}

/** All 108 cards: the given hands and top, everything else in the pile. */
export function table(n: number, hands: number[][], top: number, color: UnoColor, options: UnoOptions = ONE): { s: State; ctx: Ctx } {
  const ctx = ctxOf(n)
  const s = giantUno.start(ctx, options)
  const used = new Set([top, ...hands.flat()])
  s.hands = Object.fromEntries(ctx.ids.map((id, i) => [id, [...(hands[i] ?? [])]]))
  s.discard = [top]
  s.pile = DECK.map((c) => c.id).filter((id) => !used.has(id))
  s.color = color
  s.turn = 0
  s.dir = 1
  s.phase = 'play'
  s.until = ctx.now + 30_000
  s.called = {}
  s.exposed = null
  s.drawn = null
  return { s, ctx }
}

export const count = (s: State) => s.pile.length + s.discard.length + Object.values(s.hands).reduce((n, h) => n + h.length, 0)

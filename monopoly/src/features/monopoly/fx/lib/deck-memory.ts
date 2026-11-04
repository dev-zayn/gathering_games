import type { DeckId } from '@shared/data/cards'

// The deck a card was just drawn from: its money comes from there, not the vault.

let deck: DeckId | null = null

export const lastDeck = (): DeckId | null => deck
export const rememberDeck = (next: DeckId | null): void => {
  deck = next
}

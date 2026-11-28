// The door's showcase plays a hand out by itself: each step puts one card on
// the pile and says why it fits. Card ids are the deck's (shared/data/deck.ts).

export interface ShowStep {
  /** The card played this step (the first step's is the pile's opening card). */
  card: number
  /** Why it fits, said under the pile. */
  says: string
}

/** Red 5 opens; red 8 (its colour), green 8 (its number), green 3 (its colour, one left: «وحدة!»), the wild to go out. */
export const SHOW_STEPS: readonly ShowStep[] = [
  { card: 9, says: 'طابق اللون أو الرقم' },
  { card: 15, says: 'نفس اللون!' },
  { card: 65, says: 'نفس الرقم!' },
  { card: 55, says: 'نفس اللون… وحدة!' },
  { card: 100, says: 'جوكر على أي ورقة. خلّصت!' },
]

/** The hand the showcase starts with: every card after the opening one. */
export const SHOW_HAND: readonly number[] = SHOW_STEPS.slice(1).map((s) => s.card)

import type { RunView } from '@shared/protocol'
import type { Card, DealerId } from '@shared/run/types'
import { TRIAL_NAMES } from '@shared/run'

// What the screens ask of a run as this phone sees it.

/** The dealer of the run's floor, if its trial is the dealer's. */
export const dealerNow = (run: RunView): DealerId | null => (run.trial === 2 ? (run.dealers[run.floor - 1] ?? null) : null)

/** The floor's dealer, whichever trial it is. */
export const dealerOfFloor = (run: RunView): DealerId | null => run.dealers[run.floor - 1] ?? null

/** A card the dealer's house rule silences this table. */
export function silenced(run: RunView, card: Card): boolean {
  if (run.stage !== 'trial') return false
  const k = dealerNow(run)
  if (k === 'baroness') return card.suit === run.silencedSuit
  if (k === 'count') return card.rank >= 11 && card.rank <= 13
  return false
}

/** «حرس الباب», «حرس السور», or the dealer's own name. */
export function trialLabel(run: RunView, dealerName: (id: DealerId) => string): string {
  if (run.trial === 2) {
    const k = dealerOfFloor(run)
    return k ? dealerName(k) : 'موزّع الطابق'
  }
  return TRIAL_NAMES[run.trial]
}

/** The hand's cards in the hand's order, known ones only. */
export const cardsOf = (ids: readonly number[], cards: Readonly<Record<number, Card>>): Card[] =>
  ids.flatMap((id) => {
    const c = cards[id]
    return c ? [c] : []
  })

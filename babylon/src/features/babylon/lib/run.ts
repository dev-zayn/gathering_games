import type { RunView } from '@shared/protocol'
import type { Card, KeeperId } from '@shared/run/types'
import { TRIAL_NAMES } from '@shared/run'

// What the screens ask of a run as this phone sees it.

/** The keeper of the run's gate, if its trial is the keeper's. */
export const keeperNow = (run: RunView): KeeperId | null => (run.trial === 2 ? (run.keepers[run.gate - 1] ?? null) : null)

/** The gate's keeper, whichever trial it is. */
export const keeperOfGate = (run: RunView): KeeperId | null => run.keepers[run.gate - 1] ?? null

/** A card the keeper's curse silences this trial. */
export function silenced(run: RunView, card: Card): boolean {
  if (run.stage !== 'trial') return false
  const k = keeperNow(run)
  if (k === 'lion') return card.suit === run.silencedSuit
  if (k === 'dragon') return card.rank >= 11 && card.rank <= 13
  return false
}

/** «حرس الباب», «حرس السور», or the keeper's own name. */
export function trialLabel(run: RunView, keeperName: (id: KeeperId) => string): string {
  if (run.trial === 2) {
    const k = keeperOfGate(run)
    return k ? keeperName(k) : 'حارس البوابة'
  }
  return TRIAL_NAMES[run.trial]
}

/** The hand's cards in the hand's order, known ones only. */
export const cardsOf = (ids: readonly number[], cards: Readonly<Record<number, Card>>): Card[] =>
  ids.flatMap((id) => {
    const c = cards[id]
    return c ? [c] : []
  })

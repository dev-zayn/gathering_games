// Small reads over a run that the moves and the screen share: whose gate it
// is, which curse holds, which seals are awake, prices, a trial's numbers.

import { ITEM_SELL_PRICE } from './data/items'
import { KEEPERS } from './data/keepers'
import { TRIAL_NAMES } from './data/gates'
import { sealSellPrice } from './data/seals'
import type { Card, KeeperId, OwnedSeal, Run, SealId } from './types'

/** The current gate's keeper (null only for a malformed run). */
export const keeperOf = (run: Run): KeeperId | null => run.keepers[run.gate - 1] ?? null

/** The keeper whose curse holds right now: in its own trial (and on the loss it caused). */
export function curseOf(run: Run): KeeperId | null {
  if (run.trial !== 2 || (run.stage !== 'trial' && run.stage !== 'lost')) return null
  return keeperOf(run)
}

/** The coming or current trial's name: «حرس الباب», «حرس السور», or the keeper's. */
export function trialName(run: Run): string {
  if (run.trial === 2) {
    const keeper = keeperOf(run)
    return keeper ? KEEPERS[keeper].name : ''
  }
  return TRIAL_NAMES[run.trial]
}

/** Whether the trial ahead may be slipped past for its gift (not a keeper). */
export const canSkip = (run: Run): boolean => run.stage === 'map' && run.trial !== 2

/** The seals that speak: all but the one Lamashtu put to sleep. */
export const awakeSeals = (run: Run): OwnedSeal[] => run.seals.filter((s) => s.uid !== run.asleep)

/** Whether an awake seal of this kind is on the string. */
export const hasAwake = (run: Run, id: SealId): boolean => awakeSeals(run).some((s) => s.id === id)

/** A card the player owns, by id. */
export const cardOf = (run: Run, id: number): Card | null => run.deck.find((c) => c.id === id) ?? null

/** Whether a keeper's curse silences this card (the lion's suit, the dragon's J Q K). */
export function isSilenced(run: Run, card: Card): boolean {
  if (run.silencedSuit !== null && card.suit === run.silencedSuit) return true
  return curseOf(run) === 'dragon' && card.rank >= 11 && card.rank <= 13
}

/** The hand size: the trial's (set when it starts), or on the map the coming trial's. */
export const handSizeOf = (run: Run): number => run.handSize

/** What a seal or an item (by uid) sells for, or null if the player has no such thing. */
export function sellPriceOf(run: Run, uid: number): number | null {
  const seal = run.seals.find((s) => s.uid === uid)
  if (seal) return sealSellPrice(seal.id)
  return run.items.some((i) => i.uid === uid) ? ITEM_SELL_PRICE : null
}

/** What rerolling the bazaar costs now: 4, +1 for each reroll before it this visit. */
export const REROLL_BASE = 4
export const rerollCostOf = (run: Run): number => REROLL_BASE + (run.bazaar?.rerolls ?? 0)

/** The most seals and items a player holds. */
export const MAX_SEALS = 5
export const MAX_ITEMS = 2

/**
 * A trial's numbers: hand size 8, plays 4, discards 3, changed by the awake
 * "always" seals and the keeper; never below 1, 1, 0.
 */
export function setupOf(run: Run, asleep: number | null): { handSize: number; plays: number; discards: number } {
  let handSize = 8
  let plays = 4
  let discards = 3
  for (const s of run.seals) {
    if (s.uid === asleep) continue
    if (s.id === 'bag') handSize += 1
    if (s.id === 'porter') discards += 1
    if (s.id === 'lamassu') plays += 1
    if (s.id === 'tiamat') discards -= 1
  }
  const keeper = run.trial === 2 ? keeperOf(run) : null
  if (keeper === 'bull') plays -= 1
  if (keeper === 'scorpion') discards = 0
  if (keeper === 'humbaba') handSize -= 1
  return { handSize: Math.max(1, handSize), plays: Math.max(1, plays), discards: Math.max(0, discards) }
}

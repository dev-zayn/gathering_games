// Small reads over a run that the moves and the screen share: whose floor it
// is, which house rule holds, which charms are awake, prices, a trial's numbers.

import { ITEM_SELL_PRICE } from './data/items'
import { DEALERS } from './data/dealers'
import { TRIAL_NAMES } from './data/floors'
import { charmSellPrice } from './data/charms'
import type { Card, DealerId, OwnedCharm, Run, CharmId } from './types'

/** The current floor's dealer (null only for a malformed run). */
export const dealerOf = (run: Run): DealerId | null => run.dealers[run.floor - 1] ?? null

/** The dealer whose house rule holds right now: in its own trial (and on the loss it caused). */
export function curseOf(run: Run): DealerId | null {
  if (run.trial !== 2 || (run.stage !== 'trial' && run.stage !== 'lost')) return null
  return dealerOf(run)
}

/** The coming or current table's name: «الطاولة الأولى», «الطاولة الثانية», or the dealer's. */
export function trialName(run: Run): string {
  if (run.trial === 2) {
    const dealer = dealerOf(run)
    return dealer ? DEALERS[dealer].name : ''
  }
  return TRIAL_NAMES[run.trial]
}

/** Whether the trial ahead may be slipped past for its gift (not a dealer). */
export const canSkip = (run: Run): boolean => run.stage === 'map' && run.trial !== 2

/** The charms that speak: all but the one the hypnotist put to sleep. */
export const awakeCharms = (run: Run): OwnedCharm[] => run.charms.filter((s) => s.uid !== run.asleep)

/** Whether an awake charm of this kind is on the string. */
export const hasAwake = (run: Run, id: CharmId): boolean => awakeCharms(run).some((s) => s.id === id)

/** A card the player owns, by id. */
export const cardOf = (run: Run, id: number): Card | null => run.deck.find((c) => c.id === id) ?? null

/** Whether a dealer's house rule silences this card (the baroness's suit, the count's J Q K). */
export function isSilenced(run: Run, card: Card): boolean {
  if (run.silencedSuit !== null && card.suit === run.silencedSuit) return true
  return curseOf(run) === 'count' && card.rank >= 11 && card.rank <= 13
}

/** The hand size: the trial's (set when it starts), or on the map the coming trial's. */
export const handSizeOf = (run: Run): number => run.handSize

/** What a charm or an item (by uid) sells for, or null if the player has no such thing. */
export function sellPriceOf(run: Run, uid: number): number | null {
  const charm = run.charms.find((s) => s.uid === uid)
  if (charm) return charmSellPrice(charm.id)
  return run.items.some((i) => i.uid === uid) ? ITEM_SELL_PRICE : null
}

/** What rerolling the shop costs now: 4, +1 for each reroll before it this visit. */
export const REROLL_BASE = 4
export const rerollCostOf = (run: Run): number => REROLL_BASE + (run.shop?.rerolls ?? 0)

/** The most charms and items a player holds. */
export const MAX_CHARMS = 5
export const MAX_ITEMS = 2

/**
 * A trial's numbers: hand size 8, plays 4, discards 3, changed by the awake
 * "always" charms and the dealer; never below 1, 1, 0.
 */
export function setupOf(run: Run, asleep: number | null): { handSize: number; plays: number; discards: number } {
  let handSize = 8
  let plays = 4
  let discards = 3
  for (const s of run.charms) {
    if (s.uid === asleep) continue
    if (s.id === 'pocket') handSize += 1
    if (s.id === 'waiter') discards += 1
    if (s.id === 'hourglass') plays += 1
    if (s.id === 'serpent') discards -= 1
  }
  const dealer = run.trial === 2 ? dealerOf(run) : null
  if (dealer === 'conductor') plays -= 1
  if (dealer === 'miser') discards = 0
  if (dealer === 'pickpocket') handSize -= 1
  return { handSize: Math.max(1, handSize), plays: Math.max(1, plays), discards: Math.max(0, discards) }
}

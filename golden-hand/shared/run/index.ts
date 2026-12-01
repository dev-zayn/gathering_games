// اليد الذهبية's rules: pure functions over a plain JSON-safe Run. No DOM, no
// clock, no Math.random; every chance from the run's seed. RULES.md is the
// source of truth, `types.ts` the contract.

export * from './types'
export { FINISH_NAMES, RANK_LABELS, RANK_NAMES, SUIT_NAMES, cardName, cardValue, startingDeck } from './data/cards'
export { HANDS, handBase } from './data/hands'
export type { HandInfo } from './data/hands'
export { CHARMS, CHARM_IDS, oneDecimal, charmSellPrice, charmText } from './data/charms'
export type { CharmInfo } from './data/charms'
export { ITEMS, ITEM_IDS, ITEM_SELL_PRICE, TRICK_IDS, TICKET_IDS } from './data/items'
export type { ItemInfo } from './data/items'
export { DEALERS, DEALER_IDS, dealerText } from './data/dealers'
export type { DealerInfo } from './data/dealers'
export { LAST_FLOOR, TRIAL_NAMES, TRIAL_REWARDS, floorBase, floorName, targetOf, tidy } from './data/floors'
export { contains, evaluate, isFlush, isStraight } from './hands'
export { levelOf, preview, scorePlay } from './score'
export type { PlayScore } from './score'
export {
  MAX_ITEMS,
  MAX_CHARMS,
  REROLL_BASE,
  awakeCharms,
  canSkip,
  cardOf,
  curseOf,
  handSizeOf,
  isSilenced,
  dealerOf,
  rerollCostOf,
  sellPriceOf,
  setupOf,
  trialName,
} from './derived'
export { ERRORS, parseAction } from './parse'
export { giftOf } from './road'
export { act, newRun } from './run'
export { botAction } from './bot'
export { intFrom, pickFrom, pickWeighted, rollInt, shuffleSeeded, streamOf } from './rng'
export type { Key } from './rng'

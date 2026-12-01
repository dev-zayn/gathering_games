// جنجفة بابل's rules: pure functions over a plain JSON-safe Run. No DOM, no
// clock, no Math.random; every chance from the run's seed. RULES.md is the
// source of truth, `types.ts` the contract.

export * from './types'
export { FINISH_NAMES, RANK_LABELS, RANK_NAMES, SUIT_NAMES, cardName, cardValue, startingDeck } from './data/cards'
export { HANDS, handBase } from './data/hands'
export type { HandInfo } from './data/hands'
export { SEALS, SEAL_IDS, oneDecimal, sealSellPrice, sealText } from './data/seals'
export type { SealInfo } from './data/seals'
export { ITEMS, ITEM_IDS, ITEM_SELL_PRICE, OMEN_IDS, TABLET_IDS } from './data/items'
export type { ItemInfo } from './data/items'
export { KEEPERS, KEEPER_IDS, keeperText } from './data/keepers'
export type { KeeperInfo } from './data/keepers'
export { LAST_GATE, TRIAL_NAMES, TRIAL_REWARDS, gateBase, gateName, targetOf, tidy } from './data/gates'
export { contains, evaluate, isFlush, isStraight } from './hands'
export { levelOf, preview, scorePlay } from './score'
export type { PlayScore } from './score'
export {
  MAX_ITEMS,
  MAX_SEALS,
  REROLL_BASE,
  awakeSeals,
  canSkip,
  cardOf,
  curseOf,
  handSizeOf,
  isSilenced,
  keeperOf,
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

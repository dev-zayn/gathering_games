// معركة الأساطيل's rules: pure functions over plain JSON-safe data. No DOM, no
// clock, no Math.random: every chance comes in as `rand(n)`, a whole number in
// [0, n). RULES.md is the source of truth, `types.ts` the contract.

export * from './types'
export { ERRORS, LEVELS, LEVEL_NAMES, RADIO_WORDS, SPECIAL_NAMES, UNIT_NAMES } from './data'
export type { Level } from './data'
export {
  ALL_CELLS,
  ROW_LETTERS,
  cellAt,
  cellName,
  colOf,
  isCell,
  neighbours,
  onLine,
  parseCellName,
  radioName,
  radioWord,
  rowOf,
  squareAround,
  stepFrom,
} from './grid'
export { cellsOf, cellsOfLayout, checkLayout, fits, parseLayout, pickWith, randomLayout, slotsOf } from './layout'
export type { Rand, Slot } from './layout'
export {
  WEAPONS,
  afloatOf,
  blastFits,
  checkAttack,
  fleetSunk,
  markStruck,
  patternOf,
  raidDirOf,
  raidPath,
  resolve,
} from './attack'
export type { AttackContext, UsesLeft } from './attack'
export { emptyKnowledge, isUnknown, learn } from './knowledge'
export { admiralWeights, heaviest, lieutenantWeights, majorWeights } from './aim'
export type { Weights } from './aim'
export { botAttack, botLayout } from './ai'
export type { BotOptions } from './ai'

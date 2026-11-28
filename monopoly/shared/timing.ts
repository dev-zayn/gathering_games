// How long each event's theatre takes, in ms at normal speed. The engine adds
// these up (`busyUntil`) so clocks and computer players wait for what every
// phone is still watching; the director (src/features/monopoly/fx) plays to
// the same numbers. Change a number here and both follow.

import type { CashWhy, MonoEvent } from './protocol'

export const THEATRE = {
  picked: 350,
  orderRoll: 1300,
  orderTie: 900,
  orderSet: 1600,
  turn: 450,
  roll: 1250,
  hopBase: 240,
  hopStep: 210,
  land: 500,
  cash: 620,
  /** Bookkeeping money (a building, a mortgage): a figure and a clink, no flight. */
  cashQuick: 200,
  offerBuy: 600,
  bought: 1500,
  declined: 350,
  auctionOpen: 1300,
  bid: 200,
  bidPass: 60,
  auctionWon: 1800,
  auctionVoid: 900,
  deed: 420,
  rentDue: 1100,
  rentAsked: 300,
  rentMissed: 900,
  card: 2600,
  jailCard: 300,
  jailed: 1900,
  jailTry: 1300,
  released: 800,
  level: 480,
  /** A hotel going up: the crane, the fanfare. */
  levelHotel: 1400,
  mortgaged: 650,
  monopoly: 2400,
  debt: 900,
  bankrupt: 2600,
  tradeSent: 300,
  tradeDone: 2000,
  tradeNo: 300,
  timeUp: 1600,
  over: 1500,
} as const

const QUICK_MONEY: ReadonlySet<CashWhy> = new Set<CashWhy>(['build', 'sell', 'mortgage', 'unmortgage'])

export function eventMs(e: MonoEvent): number {
  if (e.k === 'move') return THEATRE.hopBase + Math.abs(e.steps) * THEATRE.hopStep
  if (e.k === 'cash') return QUICK_MONEY.has(e.why) ? THEATRE.cashQuick : THEATRE.cash
  if (e.k === 'level') return e.level === 5 && e.was < 5 ? THEATRE.levelHotel : THEATRE.level
  return THEATRE[e.k]
}

/** Moments worth their full length whoever's turn it is: read, or laughed at. The dice are always thrown at their own speed. */
const NEVER_HURRIED: ReadonlySet<MonoEvent['k']> = new Set<MonoEvent['k']>(['roll', 'jailTry', 'card', 'monopoly', 'bankrupt', 'auctionWon', 'tradeDone', 'timeUp', 'over', 'rentDue', 'rentAsked', 'rentMissed', 'jailed'])

/** How much faster the table runs through a computer's turn: seven of them shouldn't keep a player waiting a minute. */
export const BOT_TURN_SPEED = 1.5

/** The speed this event plays at. The engine and the director must agree. */
export function paceOf(e: MonoEvent, botTurn: boolean): number {
  return botTurn && !NEVER_HURRIED.has(e.k) ? BOT_TURN_SPEED : 1
}

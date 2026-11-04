import { BANK, POT, type CashWhy, type Party } from '../../../shared/protocol'
import { P, say, type State } from './rules'

// Money only ever moves through here, so every dinar is an event.

/** Moves cash that is there. */
export function transfer(s: State, from: Party, to: Party, amount: number, why: CashWhy, tile?: number): void {
  if (amount <= 0) return
  if (from === POT) s.pot -= amount
  else if (from !== BANK) P(s, from).cash -= amount
  if (to === POT) s.pot += amount
  else if (to !== BANK) P(s, to).cash += amount
  if (why === 'rent') {
    if (from !== BANK && from !== POT) P(s, from).stats.rentPaid += amount
    if (to !== BANK && to !== POT) P(s, to).stats.rentEarned += amount
  }
  say(s, tile === undefined ? { k: 'cash', from, to, amount, why } : { k: 'cash', from, to, amount, why, tile })
}

/** Money a player must pay: at once if it is there and nothing is owed before it, a debt if not. */
export function charge(s: State, who: string, to: Party, amount: number, why: CashWhy, tile?: number): void {
  if (amount <= 0) return
  const behind = s.debts.some((d) => d.who === who)
  if (!behind && P(s, who).cash >= amount) {
    transfer(s, who, to, amount, why, tile)
    return
  }
  s.debts.push(tile === undefined ? { who, to, amount, until: 0, why } : { who, to, amount, until: 0, why, tile })
  say(s, { k: 'debt', who, to, amount })
}

/** Every debt the cash now covers moves by itself, each player's in the order they fell due. */
export function collect(s: State): void {
  const seen = new Set<string>()
  for (let i = 0; i < s.debts.length; i++) {
    const d = s.debts[i]
    if (!d || seen.has(d.who)) continue
    if (P(s, d.who).cash >= d.amount) {
      s.debts.splice(i, 1)
      transfer(s, d.who, d.to, d.amount, d.why, d.tile)
      i = -1
      seen.clear()
    } else {
      seen.add(d.who)
    }
  }
}

/** The debt at the head of a player's line. */
export const debtOf = (s: State, who: string) => s.debts.find((d) => d.who === who) ?? null

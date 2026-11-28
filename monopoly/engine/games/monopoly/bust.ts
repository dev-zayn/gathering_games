import { BANK, type Party } from '../../../shared/protocol'
import { BID_START, HOTEL_LEVEL, streetAt } from '../../../shared/data/board'
import { ownedBy, raisable, returnCard } from './assets'
import { endTurn, finish } from './flow'
import { debtOf, transfer } from './money'
import { closeIfDone, openAuction } from './moves-auction'
import { announceSets } from './moves-build'
import { maybeEndOrder, maybeEndPick } from './moves-turn'
import { P, active, say, type Back, type State } from './rules'

// Out of the game. To a player: buildings sold to the bank at half, all the
// cash and every deed and card to them. To the bank (or a resignation): the
// buildings back in the box, cash gone, cards under their decks, every deed
// back and under the hammer one after another.

function clearClaims(s: State, who: string): void {
  s.debts = s.debts.filter((d) => d.who !== who && d.to !== who)
  if (s.pendingMove?.who === who) s.pendingMove = null
  const gone = s.rents.filter((r) => r.owner === who || r.payer === who)
  s.rents = s.rents.filter((r) => !gone.includes(r))
  for (const r of gone) say(s, { k: 'rentMissed', tile: r.tile, owner: r.owner, payer: r.payer, amount: r.amount })
  for (const t of s.trades) {
    if (t.from === who || t.to === who) say(s, { k: 'tradeNo', id: t.id, from: t.from, to: t.to, how: 'cancelled' })
  }
  s.trades = s.trades.filter((t) => t.from !== who && t.to !== who)
  const a = s.auction
  if (a) {
    a.bidders = a.bidders.filter((id) => id !== who)
    a.passed = a.passed.filter((id) => id !== who)
    if (a.high?.who === who) a.high = null
  }
}

/** Every building comes down: back to the box, and at half to their owner if a creditor gets the money. */
function clearBuildings(s: State, who: string, paid: boolean): void {
  for (const tile of ownedBy(s, who)) {
    const t = s.tiles[tile]
    if (!t || t.level === 0) continue
    const was = t.level
    if (was === HOTEL_LEVEL) s.hotels += 1
    else s.houses += was
    t.level = 0
    say(s, { k: 'level', tile, owner: who, level: 0, was, why: 'bankrupt' })
    if (paid) transfer(s, BANK, who, ((streetAt(tile)?.build ?? 0) / 2) * was, 'sell', tile)
  }
}

export function bust(s: State, who: string, to: Party, why: 'bankrupt' | 'resign'): void {
  const creditor = to !== BANK && s.p[to] ? to : null
  const wasTurn = s.turn === who && s.phase === 'play'
  say(s, { k: 'bankrupt', who, to: creditor ?? BANK })
  s.out.push(who)
  clearClaims(s, who)
  clearBuildings(s, who, creditor !== null)
  const p = P(s, who)
  transfer(s, who, creditor ?? BANK, p.cash, 'bankrupt')
  for (const deck of p.cards) {
    say(s, { k: 'jailCard', who, deck, delta: -1 })
    if (creditor) {
      P(s, creditor).cards.push(deck)
      say(s, { k: 'jailCard', who: creditor, deck, delta: 1 })
    } else {
      returnCard(s, deck)
    }
  }
  p.cards = []
  const deeds = ownedBy(s, who)
  for (const tile of deeds) {
    if (creditor) {
      const t = s.tiles[tile]
      if (t) t.owner = creditor
      say(s, { k: 'deed', tile, to: creditor, why: why === 'resign' ? 'resign' : 'bankrupt' })
    } else {
      s.tiles[tile] = null
      s.queue.push(tile)
      say(s, { k: 'deed', tile, to: null, why: why === 'resign' ? 'resign' : 'bankrupt' })
    }
  }
  if (creditor) announceSets(s, creditor, deeds)
  const left = active(s)
  if (left.length <= 1) {
    finish(s, left[0] ?? who)
    return
  }
  if (s.phase === 'pick') {
    maybeEndPick(s)
    return
  }
  if (s.phase === 'order') {
    maybeEndOrder(s)
    return
  }
  afterExit(s, wasTurn)
}

/** The table carries on: what they were deciding goes under the hammer too, and the turn moves on. */
function afterExit(s: State, wasTurn: boolean): void {
  if (wasTurn && s.offer !== null) {
    s.queue.unshift(s.offer)
    s.offer = null
  }
  const back: Back = wasTurn ? 'next' : s.step === 'auction' ? s.back : s.step
  if (s.auction) {
    s.back = back
    closeIfDone(s)
    return
  }
  const next = s.queue.shift()
  if (next !== undefined) {
    openAuction(s, { kind: 'deed', tile: next }, BID_START, back, active(s))
    return
  }
  if (wasTurn) endTurn(s)
}

export function bankrupt(s: State, me: string): string | null {
  if (s.phase !== 'play') return 'مو هسه'
  const d = debtOf(s, me)
  if (!d) return 'ما عليك دين'
  if (raisable(s, me) >= d.amount) return 'بعد تگدر تدبّر فلوسك: بيع أو ارهن'
  bust(s, me, d.to, 'bankrupt')
  return null
}

export function resign(s: State, me: string): string | null {
  if (s.phase === 'over') return 'اللعبة خلصت'
  bust(s, me, BANK, 'resign')
  return null
}

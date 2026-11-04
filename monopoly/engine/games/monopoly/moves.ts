import { isOut, type State } from './rules'
import { bid, bidPass, declineDeed } from './moves-auction'
import { build, mortgage, sell, unmortgage } from './moves-build'
import { accept, cancelOffer, offer, reject } from './moves-trade'
import { askRent, bail, buy, end, orderRoll, pickToken, roll } from './moves-turn'
import { bankrupt, resign } from './bust'

// Every move a phone (or the computer) can make, untrusted JSON in hand: an
// Arabic refusal, or null with the state changed. Callers hand in a clone and
// throw it away on a refusal.

type Raw = { type: string } & Record<string, unknown>

const tileArg = (a: Raw): number => (typeof a.tile === 'number' && Number.isInteger(a.tile) ? a.tile : -1)

export function perform(s: State, me: string, raw: unknown): string | null {
  const a = raw as Raw
  if (a.type === 'resign' && !isOut(s, me)) return resign(s, me)
  if (s.phase === 'over') return 'اللعبة خلصت'
  if (isOut(s, me)) return 'طلعت من اللعبة: تفرّج'
  switch (a.type) {
    case 'pick':
      return pickToken(s, me, a.token)
    case 'orderRoll':
      return orderRoll(s, me)
    case 'roll':
      return roll(s, me)
    case 'bail':
      return bail(s, me, a.how)
    case 'buy':
      return buy(s, me)
    case 'decline':
      if (s.phase !== 'play' || s.turn !== me) return 'مو دورك'
      if (s.debts.length > 0) return 'ننتظر الدين ينحل'
      if (s.step !== 'decide') return 'ماكو شي تقرّر عليه'
      declineDeed(s)
      return null
    case 'bid':
      return bid(s, me, a.amount)
    case 'bidPass':
      return bidPass(s, me)
    case 'end':
      return end(s, me)
    case 'askRent':
      return askRent(s, me)
    case 'build':
      return build(s, me, tileArg(a))
    case 'sell':
      return sell(s, me, tileArg(a))
    case 'mortgage':
      return mortgage(s, me, tileArg(a))
    case 'unmortgage':
      return unmortgage(s, me, tileArg(a))
    case 'offer':
      return offer(s, me, a.to, a.give, a.get)
    case 'accept':
      return accept(s, me, a.id)
    case 'reject':
      return reject(s, me, a.id)
    case 'cancelOffer':
      return cancelOffer(s, me, a.id)
    case 'bankrupt':
      return bankrupt(s, me)
    default:
      return 'حركة مو معروفة'
  }
}

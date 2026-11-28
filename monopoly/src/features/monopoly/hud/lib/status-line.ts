import { BOARD, deedAt } from '@shared/data/board'
import type { MonoEvent, MonopolyView } from '@shared/protocol'
import { nameOf, playerOf } from '../../lib/players'
import { lotName } from './words'

// The dock's one line: what the table is waiting on, worded for this phone. Drawn
// from the view, so it only speaks when the theatre has caught up.

/** The latest roll of this turn (a utility card's throw for its rent is not one), to tell a double's second go. */
export function lastRoll(view: MonopolyView): Extract<MonoEvent, { k: 'roll' }> | null {
  for (let i = view.log.length - 1; i >= 0; i--) {
    const e = view.log[i]?.e
    if (e?.k === 'turn') return null
    if (e?.k === 'roll' && !e.rent) return e
  }
  return null
}

export function statusLine(view: MonopolyView, me: string): string {
  const mine = view.turn === me
  const name = nameOf(view, view.turn)
  const self = playerOf(view, me)
  const debtor = view.debts[0]
  if (debtor) {
    if (view.debts.some((d) => d.who === me)) return 'عليك دين: دبّر فلوس بسرعة'
    return `${nameOf(view, debtor.who)} مديون ويدبّر فلوس…`
  }
  if (view.auction) return `مزاد على ${lotName(view.auction.lot)}`
  const rent = view.rents.find((r) => r.owner === me) ?? view.rents.find((r) => r.payer === me) ?? view.rents[0]
  if (rent) {
    const { owner, payer, tile, amount } = rent
    if (owner === me) return `${nameOf(view, payer)} وگف بملكك، لا تفوّتها!`
    if (payer === me) return `وگفت على ${BOARD[tile]?.name ?? ''}. إذا ما طلب ${String(amount)} تفلت`
    return `${nameOf(view, payer)} بملك ${nameOf(view, owner)}: يطلب لو ينسى؟`
  }
  if (view.offer !== null) {
    const deed = deedAt(view.offer)
    if (mine) return `${deed?.name ?? ''} بلا صاحب: تشتريها؟`
    return `${name} يفكّر يشتري ${deed?.name ?? ''}…`
  }
  if (self?.out && view.phase === 'play') return `طلعت من اللعبة. تفرّج على ${name}`
  const inJail = playerOf(view, view.turn)?.jail != null
  if (view.step === 'roll') {
    if (mine) {
      if (inJail) return 'إنت بالتوقيف: شلون تطلع؟'
      return lastRoll(view)?.doubles ? 'دبل! ارمي مرة ثانية' : 'دورك! هزّ الزار'
    }
    return inJail ? `${name} بالتوقيف، يدبّر طلعته…` : `دور ${name}: يرمي الزار…`
  }
  if (view.step === 'after') return mine ? 'رتّب أمورك وخلّص دورك' : `${name} يرتّب أموره…`
  return mine ? 'دورك' : `دور ${name}…`
}

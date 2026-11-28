import { BOARD, GROUPS } from '@shared/data/board'
import { DECKS } from '@shared/data/cards'
import { TOKENS } from '@shared/data/tokens'
import type { Lot, MonoEvent, MonopolyView } from '@shared/protocol'
import { nameOf, partyName } from '../../lib/players'
import { bi, li } from './arabic'
import { cashWords } from './cash-words'

// The table's log in a phone's words, every event: the second person on the
// phone it happened to, a name on the others. Masculine as the Iraqi default.

const spaceName = (tile: number) => BOARD[tile]?.name ?? '؟'

/** What is under the hammer, in words. */
export function lotName(lot: Lot): string {
  if (lot.kind === 'deed') return spaceName(lot.tile)
  const place = GROUPS[lot.group].name
  return lot.kind === 'hotel' ? `فندق ${bi(place)}` : `بيت ${bi(place)}`
}

/** Several players: «علي وسعد وإنت». */
function listNames(view: MonopolyView, me: string, ids: readonly string[]): string {
  return ids.map((id) => (id === me ? 'إنت' : nameOf(view, id))).join(' و')
}

export function lineWords(e: MonoEvent, me: string, view: MonopolyView): string {
  /** The verb in its two persons, for the event's own player. */
  const say = (who: string, you: string, they: string) => (who === me ? you : `${nameOf(view, who)} ${they}`)
  switch (e.k) {
    case 'picked':
      return say(e.who, `اخترت ${TOKENS[e.token].name}`, `اختار ${TOKENS[e.token].name}`)
    case 'orderRoll':
      return say(e.who, `رميت ${String(e.dice[0])} و${String(e.dice[1])}`, `رمى ${String(e.dice[0])} و${String(e.dice[1])}`)
    case 'orderTie':
      return `تعادل! ${listNames(view, me, e.who)} يرمون مرة ثانية`
    case 'orderSet':
      return e.order[0] === me ? 'إنت تبدي أول واحد' : `${nameOf(view, e.order[0])} يبدي أول واحد`
    case 'turn':
      return e.who === me ? 'دورك' : `دور ${nameOf(view, e.who)}`
    case 'roll': {
      const shout = !e.doubles ? '' : e.streak >= 3 ? ' ثلاث دبلات!' : e.streak === 2 ? ' دبل مرة ثانية!' : ' دبل!'
      const pair = `${String(e.dice[0])} و${String(e.dice[1])}`
      if (e.rent) return say(e.who, `رميت للإيجار ${pair}`, `رمى للإيجار ${pair}`)
      return say(e.who, `رميت ${pair}.${shout}`, `رمى ${pair}.${shout}`)
    }
    case 'move': {
      const to = spaceName(e.to)
      if (e.steps < 0) return say(e.who, `رجعت ${li(to)}`, `رجع ${li(to)}`)
      return e.why === 'card' ? say(e.who, `الورقة ودّتك ${li(to)}`, `الورقة ودّته ${li(to)}`) : say(e.who, `مشيت ${li(to)}`, `مشى ${li(to)}`)
    }
    case 'land':
      return say(e.who, `وگفت على ${spaceName(e.tile)}`, `وگف على ${spaceName(e.tile)}`)
    case 'cash':
      return cashWords(e, me, view)
    case 'offerBuy':
      return say(e.who, `${spaceName(e.tile)} بلا صاحب: تشتريها؟`, `يفكّر يشتري ${spaceName(e.tile)}`)
    case 'bought':
      return say(e.who, `اشتريت ${spaceName(e.tile)} بـ${String(e.price)}`, `اشترى ${spaceName(e.tile)} بـ${String(e.price)}`)
    case 'declined':
      return say(e.who, `خلّيت ${spaceName(e.tile)} للمزاد`, `خلّى ${spaceName(e.tile)} للمزاد`)
    case 'auctionOpen':
      return `مزاد على ${lotName(e.lot)}، يبدي من ${String(e.min)}`
    case 'bid':
      return say(e.who, `زايدت بـ${String(e.amount)}`, `زايد بـ${String(e.amount)}`)
    case 'bidPass':
      return say(e.who, 'طلعت من المزاد', 'طلع من المزاد')
    case 'auctionWon':
      return say(e.who, `ربحت المزاد: ${lotName(e.lot)} بـ${String(e.amount)}`, `ربح المزاد: ${lotName(e.lot)} بـ${String(e.amount)}`)
    case 'auctionVoid':
      return `محّد زايد على ${lotName(e.lot)}`
    case 'deed':
      if (e.to === null) return `${spaceName(e.tile)} رجعت للبنك`
      return e.to === me ? `${spaceName(e.tile)} صارت إلك` : `${spaceName(e.tile)} صارت ${li(nameOf(view, e.to))}`
    case 'rentDue':
      if (e.owner === me) return `${nameOf(view, e.payer)} بملكك: الإيجار ${String(e.amount)}`
      if (e.payer === me) return `وگفت بملك ${nameOf(view, e.owner)}: الإيجار ${String(e.amount)}`
      return `${nameOf(view, e.payer)} وگف بملك ${nameOf(view, e.owner)}`
    case 'rentAsked':
      if (e.owner === me) return `طلبت إيجارك من ${nameOf(view, e.payer)}`
      if (e.payer === me) return `${nameOf(view, e.owner)} طلب إيجاره منك`
      return `${nameOf(view, e.owner)} طلب إيجاره من ${nameOf(view, e.payer)}`
    case 'rentMissed':
      if (e.owner === me) return `راح عليك إيجار ${nameOf(view, e.payer)}: ${String(e.amount)}. نمت!`
      if (e.payer === me) return `فلتت! ${nameOf(view, e.owner)} نسى يطلب ${String(e.amount)}`
      return `${nameOf(view, e.owner)} نسى يطلب إيجاره من ${nameOf(view, e.payer)}`
    case 'card': {
      const title = DECKS[e.deck][e.card]?.title ?? '؟'
      return say(e.who, `سحبت ورقة: ${title}`, `سحب ورقة: ${title}`)
    }
    case 'jailCard':
      if (e.delta > 0) return say(e.who, 'صارت عندك واسطة', 'صارت عنده واسطة')
      return say(e.who, 'راحت واسطتك', 'راحت واسطته')
    case 'jailed':
      if (e.why === 'doubles') return say(e.who, 'ثلاث دبلات! للتوقيف رأساً', 'جاب ثلاث دبلات وراح للتوقيف')
      return say(e.who, 'انلزمت! للتوقيف', 'انلزم وراح للتوقيف')
    case 'jailTry':
      if (e.ok) return say(e.who, `جربت حظك: ${String(e.dice[0])} و${String(e.dice[1])}. دبل!`, `جرّب حظه وجاب دبل!`)
      return say(e.who, `جربت حظك: ${String(e.dice[0])} و${String(e.dice[1])}. ماكو`, `جرّب حظه: ${String(e.dice[0])} و${String(e.dice[1])}. ماكو`)
    case 'released':
      switch (e.how) {
        case 'pay':
          return say(e.who, 'دفعت الكفالة وطلعت', 'دفع الكفالة وطلع')
        case 'card':
          return say(e.who, 'طلعت بالواسطة', 'طلع بالواسطة')
        case 'doubles':
          return say(e.who, 'طلعت بالدبل', 'طلع بالدبل')
        case 'forced':
          return say(e.who, 'خلصت محاولاتك فدفعت وطلعت', 'خلصت محاولاته فدفع وطلع')
      }
      break
    case 'level': {
      const place = spaceName(e.tile)
      if (e.why === 'bankrupt') return `بنايات ${place} رجعت للبنك`
      if (e.level < e.was) return say(e.owner, `بعت بناية من ${place}`, `باع بناية من ${place}`)
      return e.level === 5 ? say(e.owner, `بنيت فندق ${bi(place)}`, `بنى فندق ${bi(place)}`) : say(e.owner, `بنيت بيت ${bi(place)}`, `بنى بيت ${bi(place)}`)
    }
    case 'mortgaged':
      return e.on ? say(e.owner, `رهنت ${spaceName(e.tile)}`, `رهن ${spaceName(e.tile)}`) : say(e.owner, `فكّيت رهن ${spaceName(e.tile)}`, `فكّ رهن ${spaceName(e.tile)}`)
    case 'monopoly':
      return say(e.who, `جمعت ${GROUPS[e.group].name} كلها!`, `جمع ${GROUPS[e.group].name} كلها!`)
    case 'debt':
      return say(e.who, `طلع عليك ${String(e.amount)} ${li(partyName(view, e.to))}`, `مديون ${String(e.amount)} ${li(partyName(view, e.to))}`)
    case 'bankrupt':
      return say(e.who, 'أفلست!', 'أفلس!')
    case 'tradeSent':
      if (e.from === me) return `بعثت عرض ${li(nameOf(view, e.to))}`
      return e.to === me ? `${nameOf(view, e.from)} بعثلك عرض` : `${nameOf(view, e.from)} بعث عرض ${li(nameOf(view, e.to))}`
    case 'tradeDone':
      if (e.from === me || e.to === me) return `تمّت الصفقة ويّا ${nameOf(view, e.from === me ? e.to : e.from)}`
      return `${nameOf(view, e.from)} و${nameOf(view, e.to)} سوّوا صفقة`
    case 'tradeNo':
      return tradeNoWords(e, me, view)
    case 'timeUp':
      return 'خلص الوقت! الأغنى يربح'
    case 'over':
      return e.winner === me ? 'ربحت اللعبة!' : `${nameOf(view, e.winner)} ربح اللعبة`
  }
  return ''
}

function tradeNoWords(e: Extract<MonoEvent, { k: 'tradeNo' }>, me: string, view: MonopolyView): string {
  const from = nameOf(view, e.from)
  const to = nameOf(view, e.to)
  switch (e.how) {
    case 'rejected':
      if (e.from === me) return `${to} رفض عرضك`
      return e.to === me ? `رفضت عرض ${from}` : `${to} رفض عرض ${from}`
    case 'cancelled':
      return e.from === me ? 'سحبت عرضك' : `${from} سحب عرضه`
    case 'expired':
      return e.from === me ? `عرضك ${li(to)} راح عليه الوقت` : `عرض ${from} راح عليه الوقت`
  }
}

/** The player a line is about, for its little token; null for the table's own lines. */
export function lineActor(e: MonoEvent): string | null {
  switch (e.k) {
    case 'cash':
      return e.from !== 'bank' && e.from !== 'pot' ? e.from : e.to !== 'bank' && e.to !== 'pot' ? e.to : null
    case 'deed':
      return e.to
    case 'rentDue':
    case 'rentMissed':
      return e.payer
    case 'rentAsked':
    case 'level':
    case 'mortgaged':
      return e.owner
    case 'tradeSent':
    case 'tradeDone':
    case 'tradeNo':
      return e.from
    case 'over':
      return e.winner
    case 'auctionOpen':
    case 'auctionVoid':
    case 'orderTie':
    case 'orderSet':
    case 'timeUp':
      return null
    default:
      return e.who
  }
}

import { BOARD } from '@shared/data/board'
import { BANK, POT, type MonoEvent, type MonopolyView, type Party } from '@shared/protocol'
import { nameOf } from '../../lib/players'
import { bi, li } from './arabic'

// One money move in a phone's own words: «دفعت 200 لعلي» on the payer's phone,
// «سعد دفع 200 لعلي» on the others'.

type Cash = Extract<MonoEvent, { k: 'cash' }>

const isPlayer = (p: Party) => p !== BANK && p !== POT

/** «لعلي», «للبنك», «للگراج», or «إلك» when it comes to this phone. */
function toWord(view: MonopolyView, me: string, party: Party): string {
  if (party === BANK) return 'للبنك'
  if (party === POT) return 'للگراج'
  return party === me ? 'إلك' : li(nameOf(view, party))
}

/** Money leaving a player: «دفعت 50 <rest>» or «سعد دفع 50 <rest>». */
const paid = (view: MonopolyView, me: string, who: Party, n: number, rest: string) => (who === me ? `دفعت ${String(n)} ${rest}` : `${nameOf(view, who)} دفع ${String(n)} ${rest}`).trim()
/** Money reaching a player: «استلمت 50 <rest>» or «سعد استلم 50 <rest>». */
const got = (view: MonopolyView, me: string, who: Party, n: number, rest: string) => (who === me ? `استلمت ${String(n)} ${rest}` : `${nameOf(view, who)} استلم ${String(n)} ${rest}`).trim()

const tileName = (tile: number | undefined) => (tile === undefined ? '' : (BOARD[tile]?.name ?? ''))

export function cashWords(e: Cash, me: string, view: MonopolyView): string {
  const { from, to, amount: n, why } = e
  const place = tileName(e.tile)
  // Between two players, whatever the reason.
  if (isPlayer(from) && isPlayer(to)) {
    if (why === 'bankrupt') return from === me ? `كل فلوسك راحت ${toWord(view, me, to)}` : `فلوس ${nameOf(view, from)} راحت ${toWord(view, me, to)}: ${String(n)}`
    const reason = why === 'rent' ? '' : why === 'trade' ? 'بالصفقة' : why === 'card' ? 'من الورقة' : ''
    if (to === me) return `${nameOf(view, from)} دفعلك ${String(n)} ${reason}`.trim()
    return paid(view, me, from, n, `${toWord(view, me, to)} ${reason}`)
  }
  switch (why) {
    case 'go':
      return got(view, me, to, n, 'راتب من انطلق')
    case 'rent':
      return paid(view, me, from, n, 'إيجار')
    case 'buy':
      return paid(view, me, from, n, place ? `على ${place}` : 'للبنك')
    case 'tax':
      return paid(view, me, from, n, to === POT ? 'ضريبة، راحت للگراج' : 'ضريبة')
    case 'card':
      return isPlayer(from) ? paid(view, me, from, n, to === POT ? 'من الورقة، راحت للگراج' : 'من الورقة') : got(view, me, to, n, 'من الورقة')
    case 'auction':
      return paid(view, me, from, n, 'بالمزاد')
    case 'build':
      return paid(view, me, from, n, place ? `بناء على ${place}` : 'بناء')
    case 'sell':
      return got(view, me, to, n, place ? `من بيع بناية ${bi(place)}` : 'من بيع بناية')
    case 'mortgage':
      return got(view, me, to, n, place ? `رهن ${place}` : 'رهن')
    case 'unmortgage':
      return paid(view, me, from, n, place ? `فك رهن ${place}` : 'فك رهن')
    case 'trade':
      return isPlayer(from) ? paid(view, me, from, n, 'بالصفقة') : got(view, me, to, n, 'بالصفقة')
    case 'bail':
      return paid(view, me, from, n, to === POT ? 'كفالة، راحت للگراج' : 'كفالة')
    case 'bankrupt':
      return isPlayer(from) ? paid(view, me, from, n, 'وهو يفلس') : got(view, me, to, n, 'من مفلس')
    case 'pot':
      return got(view, me, to, n, 'من جيبة الگراج')
  }
}

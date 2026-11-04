import { ACTION_NAMES, ROLE_NAMES, coinsWords } from '../../../shared/data/names'
import type { CoupAction, CoupLine } from '../../../shared/protocol'
import type { Event } from './rules'

// What just happened, in a line for one phone: «أخذت عملتين» on yours,
// «علي أخذ عملتين» on everyone else's, «… عليك!» when it lands on you.

type Name = (id: string) => string

/** What a declared action says it will do: `mine` on the actor's phone, `t` the target as this phone calls them. */
function intent(action: CoupAction, mine: boolean, t: string | null): string {
  switch (action) {
    case 'income':
      return mine ? 'أخذت عملة' : 'أخذ عملة'
    case 'aid':
      return mine ? 'تطلب مساعدة خارجية' : 'يطلب مساعدة خارجية'
    case 'coup':
      return `${mine ? 'سوّيت' : 'سوّى'} انقلاب ${t === null ? 'عليك!' : `على ${t}`}`
    case 'tax':
      return mine ? 'تريد 3 عملات ضريبة' : 'يريد 3 عملات ضريبة'
    case 'assassinate':
      return t === null ? 'يريد يغتالك!' : `${mine ? 'تريد تغتال' : 'يريد يغتال'} ${t}`
    case 'steal':
      return t === null ? 'يريد يسرقك!' : `${mine ? 'تريد تسرق' : 'يريد يسرق'} ${t}`
    case 'exchange':
      return mine ? 'تريد تبدّل ورقك ويّا البلاط' : 'يريد يبدّل ورقه ويّا البلاط'
    case 'examine':
      return t === null ? 'يريد يفتّش ورقتك!' : `${mine ? 'تريد تفتّش' : 'يريد يفتّش'} ورقة ${t}`
  }
}

function text(e: Event, me: string, name: Name): string {
  switch (e.k) {
    case 'deal':
      return e.first === me ? `اللعبة ${String(e.game)}: إنت تبدي` : `اللعبة ${String(e.game)}: ${name(e.first)} يبدي`
    case 'declare': {
      const what = intent(e.action, e.by === me, e.target === me ? null : name(e.target ?? ''))
      const claim = e.role ? ` · «أنا ${ROLE_NAMES[e.role]}»` : ''
      return e.by === me ? `${what}${claim}` : `${name(e.by)} ${what}${claim}`
    }
    case 'coins':
      if (e.from) {
        if (e.to === me) return `سرقت ${coinsWords(e.amount)} من ${name(e.from)}`
        if (e.from === me) return `${name(e.to)} سرق منك ${coinsWords(e.amount)}`
        return `${name(e.to)} سرق ${coinsWords(e.amount)} من ${name(e.from)}`
      }
      return e.to === me ? `أخذت ${coinsWords(e.amount)}` : `${name(e.to)} أخذ ${coinsWords(e.amount)}`
    case 'refund':
      return e.to === me ? `رجعتلك ${coinsWords(e.amount)}` : `رجعت ${coinsWords(e.amount)} لـ${name(e.to)}`
    case 'challenge': {
      const role = ROLE_NAMES[e.role]
      if (e.truthful) {
        if (e.by === me) return `ما صدّگت ${name(e.of)}… وطلع عنده ${role}!`
        if (e.of === me) return `${name(e.by)} ما صدّگك… وطلع عندك ${role}!`
        return `${name(e.by)} ما صدّگ ${name(e.of)}… وطلع عنده ${role}!`
      }
      if (e.by === me) return `كشفت ${name(e.of)}: ما عنده ${role}!`
      if (e.of === me) return `${name(e.by)} كشفك: ما عندك ${role}!`
      return `${name(e.by)} كشف ${name(e.of)}: ما عنده ${role}!`
    }
    case 'block':
      return e.by === me
        ? `صدّيت ${ACTION_NAMES[e.action]} ${name(e.of)} بـ«${ROLE_NAMES[e.role]}»`
        : `${name(e.by)} يصدّ ${ACTION_NAMES[e.action]} ${e.of === me ? 'مالتك' : name(e.of)}: «أنا ${ROLE_NAMES[e.role]}»`
    case 'stopped':
      return e.of === me ? `انصدّ ${ACTION_NAMES[e.action]} مالتك` : `انصدّ ${ACTION_NAMES[e.action]} ${name(e.of)}`
    case 'lose':
      return e.who === me ? `خسرت ${ROLE_NAMES[e.role]}` : `${name(e.who)} خسر ${ROLE_NAMES[e.role]}`
    case 'out':
      return e.who === me ? 'انطردت من اللعبة!' : `${name(e.who)} انطرد من اللعبة`
    case 'exchange':
      return e.by === me ? 'بدّلت ورقك ويّا البلاط' : `${name(e.by)} بدّل ورقه ويّا البلاط`
    case 'examine': {
      const of = e.of === me ? 'ورقتك' : `ورقة ${name(e.of)}`
      if (e.by === me) return e.forced ? `فتّشت ${of} وبدّلتها` : `فتّشت ${of} ورجّعتها`
      return e.forced ? `${name(e.by)} فتّش ${of} وبدّلها` : `${name(e.by)} فتّش ${of} ورجّعها`
    }
    case 'timeout':
      return e.who === me ? 'خلص وقتك' : `خلص وقت ${name(e.who)}`
    case 'win':
      if (e.champion) return e.who === me ? 'إنت تحكم البلد!' : `${name(e.who)} يحكم البلد!`
      return e.who === me ? 'ربحت هاللعبة!' : `${name(e.who)} ربح هاللعبة`
  }
}

/** Your doing, or it lands on you, or neither. */
function tone(e: Event, me: string): CoupLine['tone'] {
  switch (e.k) {
    case 'declare':
      return e.by === me ? 'you' : e.target === me ? 'hit' : 'plain'
    case 'coins':
      return e.to === me ? 'you' : e.from === me ? 'hit' : 'plain'
    case 'challenge':
      if (e.by === me) return e.truthful ? 'hit' : 'you'
      if (e.of === me) return e.truthful ? 'you' : 'hit'
      return 'plain'
    case 'block':
      return e.by === me ? 'you' : e.of === me ? 'hit' : 'plain'
    case 'stopped':
      return e.of === me ? 'hit' : e.by === me ? 'you' : 'plain'
    case 'lose':
    case 'out':
    case 'timeout':
      return e.who === me ? 'hit' : 'plain'
    case 'examine':
      return e.by === me ? 'you' : e.of === me ? 'hit' : 'plain'
    case 'refund':
      return e.to === me ? 'you' : 'plain'
    case 'exchange':
      return e.by === me ? 'you' : 'plain'
    case 'win':
      return e.who === me ? 'you' : 'plain'
    case 'deal':
      return 'plain'
  }
}

export const lineFor = (e: Event, me: string, name: Name): CoupLine => {
  const { n, ...event } = e
  return { n, text: text(e, me, name), tone: tone(e, me), e: event }
}

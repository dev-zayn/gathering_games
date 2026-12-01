// The floors' dealers: the club's house dealers, each with a house rule that
// holds for its own table. RULES.md, "Dealers". The rules are in the trial's
// moves and `score.ts`.

import type { DealerId, Suit } from '../types'
import { SUIT_NAMES } from './cards'

export interface DealerInfo {
  id: DealerId
  name: string
  /** The house rule in words (the baroness's before her suit is drawn: see `dealerText`). */
  text: string
}

const dealer = (id: DealerId, name: string, text: string): DealerInfo => ({ id, name, text })

export const DEALERS: Readonly<Record<DealerId, DealerInfo>> = {
  baroness: dealer('baroness', 'البارونة', 'أوراق لون واحد لا تُحتسب'),
  count: dealer('count', 'الكونت', 'الولد والملكة والملك لا يُحتسبون'),
  conductor: dealer('conductor', 'قائد الأوركسترا', 'لعبة أقل'),
  miser: dealer('miser', 'البخيل', 'ممنوع الرمي'),
  pickpocket: dealer('pickpocket', 'النشّال', 'ورقة أقل في يدك'),
  tycoon: dealer('tycoon', 'الثري', 'الهدف أكبر'),
  dandy: dealer('dandy', 'المتأنّق', 'كل لعبة يجب أن تكون 5 أوراق'),
  magician: dealer('magician', 'الساحر', 'بعد كل لعبة تختفي ورقة من يدك'),
  inspector: dealer('inspector', 'المفتّش', 'مستويات الأيدي لا تُحتسب'),
  hypnotist: dealer('hypnotist', 'المنوّم', 'وسام واحد نائم'),
}

export const DEALER_IDS = Object.keys(DEALERS) as DealerId[]

/** A dealer's house rule in words; the baroness's names its suit once drawn: «أوراق القلب لا تُحتسب». */
export function dealerText(id: DealerId, suit: Suit | null = null): string {
  if (id === 'baroness' && suit !== null) return `أوراق ال${SUIT_NAMES[suit]} لا تُحتسب`
  return DEALERS[id].text
}

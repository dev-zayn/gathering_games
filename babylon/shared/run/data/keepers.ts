// The gates' keepers: Mesopotamia's beasts and demons, each with a curse that
// holds for its own trial. RULES.md, "Keepers". The curses are in the trial's
// moves and `score.ts`.

import type { KeeperId, Suit } from '../types'
import { SUIT_NAMES } from './cards'

export interface KeeperInfo {
  id: KeeperId
  name: string
  /** The curse in words (the lion's before its suit is drawn: see `keeperText`). */
  text: string
}

const keeper = (id: KeeperId, name: string, text: string): KeeperInfo => ({ id, name, text })

export const KEEPERS: Readonly<Record<KeeperId, KeeperInfo>> = {
  lion: keeper('lion', 'الأسد', 'ورق لون واحد ساكت'),
  dragon: keeper('dragon', 'المشخشو', 'الولد والبنت والشايب ساكتين'),
  bull: keeper('bull', 'ثور السماء', 'لعبة أقل'),
  scorpion: keeper('scorpion', 'الرجل العقرب', 'ماكو رمي'),
  humbaba: keeper('humbaba', 'خمبابا', 'ورقة أقل بيدك'),
  anzu: keeper('anzu', 'أنزو', 'الهدف أكبر'),
  ereshkigal: keeper('ereshkigal', 'إرشكيگال', 'كل لعبة لازم 5 أوراق'),
  pazuzu: keeper('pazuzu', 'پازوزو', 'كل لعبة تطير ورقة من يدك'),
  nergal: keeper('nergal', 'نرگال', 'مستويات الأيادي ما تنحسب'),
  lamashtu: keeper('lamashtu', 'لاماشتو', 'ختم واحد نايم'),
}

export const KEEPER_IDS = Object.keys(KEEPERS) as KeeperId[]

/** A keeper's curse in words; the lion's names its suit once drawn: «ورق الشمس ساكت». */
export function keeperText(id: KeeperId, suit: Suit | null = null): string {
  if (id === 'lion' && suit !== null) return `ورق ال${SUIT_NAMES[suit]} ساكت`
  return KEEPERS[id].text
}

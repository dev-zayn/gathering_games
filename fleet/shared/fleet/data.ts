// The words of the battle as the screen says them (RULES.md): the crafts, the
// special weapons, the computer's officers, the rows' radio words, the refusals.

import type { Special, UnitId } from './types'

/** Each craft's name (RULES.md, "The fleet"). */
export const UNIT_NAMES: Readonly<Record<UnitId, string>> = {
  battleship: 'البارجة',
  attackPlane: 'القاذفة',
  spyPlane: 'طائرة الاستطلاع',
  fighter: 'المقاتلة',
  tank: 'الدبابة',
}

/** Each special weapon's name. */
export const SPECIAL_NAMES: Readonly<Record<Special, string>> = {
  salvo: 'رشقة صواريخ',
  raid: 'غارة جوية',
  blast: 'قصف مدفعي',
  scan: 'مسح راداري',
}

/** The computer's three officers, weakest first. */
export type Level = 'easy' | 'medium' | 'hard'
export const LEVELS: readonly Level[] = ['easy', 'medium', 'hard']

/** Each officer's rank, as the screen names him. */
export const LEVEL_NAMES: Readonly<Record<Level, string>> = {
  easy: 'الملازم',
  medium: 'الرائد',
  hard: 'الأدميرال',
}

/** The rows' radio words, A to I: «برافو 3» is B3. */
export const RADIO_WORDS: readonly string[] = [
  'ألفا',
  'برافو',
  'تشارلي',
  'دلتا',
  'إيكو',
  'فوكستروت',
  'غولف',
  'هوتيل',
  'إنديا',
]

/**
 * Every refusal, as the screen says it (RULES.md, "Refusals"). `turn` and `fleet` are
 * the engine's to give; the layout's own reasons (`layout`, `twice`, `overlap`) are
 * `parseLayout`'s.
 */
export const ERRORS = {
  turn: 'ليس دورك',
  struck: 'هذه الخانة ضُربت من قبل',
  unavailable: 'هذا السلاح غير متاح',
  noUses: 'انتهت مرات هذا السلاح',
  oneSpecial: 'سلاح خاص واحد في الدور',
  raidEdge: 'الغارة تبدأ من طرف الشبكة',
  blastRoom: 'القصف يحتاج مربعًا كاملًا داخل الشبكة',
  offGrid: 'خارج الشبكة',
  fleet: 'رتّب أسطولك كاملًا أولًا',
  layout: 'ترتيب الأسطول غير صالح',
  twice: 'كل قطعة مرة واحدة فقط',
  overlap: 'لا تضع قطعة فوق أخرى',
} as const

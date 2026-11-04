import type { CoupAction, CoupFifth, CoupRole } from '@shared/protocol'

// The actions as the keys and the summary card show them: what each does
// to the purse, in a word, and its line on the summary card. The rules
// themselves (costs, claims, blocks) are shared/data/court.ts.

export interface ActionWords {
  /** On the key, under the name: «+3», «−7»… (null: the key shows an icon). */
  effect: string | null
  /** The summary card's line. */
  line: string
  /** Who may stop it, as the summary card says it. */
  stops?: (fifth: CoupFifth) => string
}

export const ACTION_WORDS: Record<CoupAction, ActionWords> = {
  income: { effect: '+1', line: 'خذ عملة من الخزنة. ماكو أحد يگدر يوقفها.' },
  aid: { effect: '+2', line: 'خذ عملتين من الخزنة.', stops: () => 'أي واحد يدّعي الدوق يصدّها' },
  coup: { effect: '−7', line: 'ادفع 7 وخلّي لاعب يخسر ورقة. ما تنصدّ. بـ10 عملات لازم تسوّيها.' },
  tax: { effect: '+3', line: 'خذ 3 عملات من الخزنة.' },
  assassinate: { effect: '−3', line: 'ادفع 3 وخلّي لاعب يخسر ورقة.', stops: () => 'الكونتيسة تصدّها' },
  steal: { effect: '+2', line: 'خذ عملتين من لاعب (لو وحدة إذا ما عنده غيرها).', stops: (fifth) => (fifth === 'ambassador' ? 'القبطان أو السفير يصدّها' : 'القبطان أو المحقّق يصدّها') },
  exchange: { effect: null, line: 'اسحب من البلاط، بدّل ويّا ورقك، ورجّع الباقي.' },
  examine: { effect: null, line: 'شوف ورقة من ورق لاعب، وإذا تريد خلّيه يبدّلها.' },
}

/** The exchange's line by the fifth character: two cards drawn, or one. */
export const exchangeLine = (fifth: CoupFifth): string =>
  fifth === 'ambassador' ? 'اسحب ورقتين من البلاط، بدّل ويّا ورقك، ورجّع ثنتين.' : 'اسحب ورقة من البلاط، بدّلها ويّا وحدة من ورقك لو خلّيها، ورجّع وحدة.'

/** What each character does, for the summary card's rows. */
export const ROLE_POWERS: Record<CoupRole, { acts: CoupAction[]; blocks: string | null }> = {
  duke: { acts: ['tax'], blocks: 'يصدّ المساعدة الخارجية' },
  assassin: { acts: ['assassinate'], blocks: null },
  captain: { acts: ['steal'], blocks: 'يصدّ السرقة' },
  ambassador: { acts: ['exchange'], blocks: 'يصدّ السرقة' },
  inquisitor: { acts: ['exchange', 'examine'], blocks: 'يصدّ السرقة' },
  contessa: { acts: [], blocks: 'تصدّ الاغتيال' },
}

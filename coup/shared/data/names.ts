import type { CoupAction, CoupRole } from '../protocol'

// The court's names in Arabic, for the engine's lines and the phones' keys.
// Light Iraqi: «يسرگ» not «يسرق» is too much for a key, so the keys stay
// plain and the table's talk carries the dialect.

export const ROLE_NAMES: Record<CoupRole, string> = {
  duke: 'الدوق',
  assassin: 'القاتل',
  captain: 'القبطان',
  ambassador: 'السفير',
  inquisitor: 'المحقّق',
  contessa: 'الكونتيسة',
}

/** For the cards' small print. */
export const ROLE_LATIN: Record<CoupRole, string> = {
  duke: 'DUKE',
  assassin: 'ASSASSIN',
  captain: 'CAPTAIN',
  ambassador: 'AMBASSADOR',
  inquisitor: 'INQUISITOR',
  contessa: 'CONTESSA',
}

export const ACTION_NAMES: Record<CoupAction, string> = {
  income: 'دخل',
  aid: 'مساعدة خارجية',
  coup: 'انقلاب',
  tax: 'ضريبة',
  assassinate: 'اغتيال',
  steal: 'سرقة',
  exchange: 'تبديل',
  examine: 'تفتيش',
}

/** «عملة»، «عملتين»، «3 عملات»، «11 عملة». */
export function coinsWords(n: number): string {
  if (n === 1) return 'عملة'
  if (n === 2) return 'عملتين'
  if (n >= 3 && n <= 10) return `${String(n)} عملات`
  return `${String(n)} عملة`
}

/** A signed amount inside an Arabic line, kept left to right («+3», not «3+»). */
export const signed = (n: number): string => `⁦${n > 0 ? '+' : n < 0 ? '−' : ''}${String(Math.abs(n))}⁩`

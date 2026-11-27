// A category's lines as secrets, the group's own categories, and the check that
// keeps an insider from typing the word itself.

import { CATEGORIES } from './data/categories'

export interface Secret {
  word: string
  /** Who or what the word stands for — insiders only. Empty when none. */
  meaning: string
}

/** «اريل = قاسم» → { word: 'اريل', meaning: 'قاسم' }. */
export function parseLine(line: string): Secret {
  const [word = '', ...rest] = line.split('=')
  return { word: word.trim(), meaning: rest.join('=').trim() }
}

/** Splits the custom-category text: one per line, or comma-separated. */
export function splitLines(text: string): string[] {
  return text
    .split(/\n|،|,/)
    .map((l) => l.trim())
    .filter((l) => parseLine(l).word)
}

/** Every category's lines — the built-ins, then the group's own (which win on a clash). */
export function allCategories(custom: Readonly<Record<string, readonly string[]>>): Record<string, readonly string[]> {
  const out: Record<string, readonly string[]> = {}
  for (const [name, c] of Object.entries(CATEGORIES)) out[name] = c.words
  return { ...out, ...custom }
}

export function secretsOf(lines: readonly string[] | undefined): Secret[] {
  const seen = new Set<string>()
  const out: Secret[] = []
  for (const s of (lines ?? []).map(parseLine)) {
    if (!s.word || seen.has(s.word)) continue
    seen.add(s.word)
    out.push(s)
  }
  return out
}

/** A category needs this many secrets: one to hide, the rest to guess against. */
export const MIN_WORDS = 4

/** Bounds on a group's own categories — they travel to the host's table on start. */
export const CUSTOM_LIMITS = { categories: 8, lines: 60, chars: 30, title: 24 } as const

/**
 * Arabic spelled loosely: no tashkeel or tatweel, the alefs as one, ة as ه, ى as ي,
 * the Persian letters as their Arabic pairs, spaces squeezed. Two spellings of one
 * word meet here.
 */
export function loose(text: string): string {
  return text
    .normalize('NFKC')
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/گ/g, 'ك')
    .replace(/چ/g, 'ج')
    .replace(/پ/g, 'ب')
    .replace(/ڤ/g, 'ف')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

/** The line says the secret word (or, for a group's nickname, who it means). */
export function saysTheWord(line: string, secret: Secret): boolean {
  const said = ` ${loose(line).replace(/[^\p{L}\p{N} ]/gu, ' ')} `
  const has = (w: string) => {
    const l = loose(w)
    if (l.length < 2) return false
    // As a word of its own, or with ال in front: «الدولمة».
    return said.includes(` ${l} `) || said.includes(` ال${l} `) || (l.startsWith('ال') && said.includes(` ${l.slice(2)} `))
  }
  return has(secret.word) || (secret.meaning !== '' && has(secret.meaning))
}

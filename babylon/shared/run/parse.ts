// Moves arrive as untrusted JSON (from the relay, from a saved page): this
// turns one into a RunAction or nothing, and names every refusal.

import type { RunAction } from './types'

/** Every refusal, as the screen says it (RULES.md, "Refusals"). */
export const ERRORS = {
  stage: 'مو وقتها',
  pick: 'اختار من 1 لـ 5 أوراق',
  notInHand: 'هاي الورقة مو بيدك',
  noDiscards: 'ما بقت رميات',
  five: 'لازم 5 أوراق',
  silver: 'ما عندك فضة كافية',
  sealRoom: 'ماكو مكان للختم',
  room: 'ماكو مكان',
  omenCards: 'هذا الفال يحتاج أوراق من يدك',
  keeper: 'حارس البوابة ما ينعبر',
  nothing: 'ماكو هيج شي',
} as const

const isInt = (v: unknown): v is number => typeof v === 'number' && Number.isSafeInteger(v)

/** A list of whole numbers, or null. */
function intList(v: unknown): number[] | null {
  if (!Array.isArray(v) || v.length > 64) return null
  const out: number[] = []
  for (const x of v as unknown[]) {
    if (!isInt(x)) return null
    out.push(x)
  }
  return out
}

/** A well-formed move, or null. Whether it is allowed is `act`'s question. */
export function parseAction(raw: unknown): RunAction | null {
  if (typeof raw !== 'object' || raw === null) return null
  const a = raw as Record<string, unknown>
  switch (a.type) {
    case 'fight':
    case 'skip':
    case 'reroll':
    case 'collect':
    case 'leave':
    case 'endless':
      return { type: a.type }
    case 'play':
    case 'discard': {
      const cards = intList(a.cards)
      return cards ? { type: a.type, cards } : null
    }
    case 'order': {
      const hand = intList(a.hand)
      return hand ? { type: 'order', hand } : null
    }
    case 'arrange': {
      const seals = intList(a.seals)
      return seals ? { type: 'arrange', seals } : null
    }
    case 'use': {
      if (!isInt(a.item)) return null
      if (a.cards === undefined) return { type: 'use', item: a.item }
      const cards = intList(a.cards)
      return cards ? { type: 'use', item: a.item, cards } : null
    }
    case 'sell':
      return isInt(a.uid) ? { type: 'sell', uid: a.uid } : null
    case 'buy':
      return isInt(a.stall) ? { type: 'buy', stall: a.stall } : null
    default:
      return null
  }
}

/** Whether `next` is `now` in another order (the same members, none twice). */
export function isPermutation(now: readonly number[], next: readonly number[]): boolean {
  if (now.length !== next.length || new Set(next).size !== next.length) return false
  return next.every((x) => now.includes(x))
}

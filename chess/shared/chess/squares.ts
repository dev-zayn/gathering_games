import type { Square } from './types'

const FILES = 'abcdefgh'

/** 'e4' for 28. */
export function squareName(sq: Square): string {
  return `${FILES.charAt(sq & 7)}${String((sq >> 3) + 1)}`
}

/** 28 for 'e4'; null for anything that is not a square. */
export function parseSquare(name: string): Square | null {
  if (name.length !== 2) return null
  const file = FILES.indexOf(name.charAt(0))
  const rank = name.charCodeAt(1) - 49
  if (file < 0 || rank < 0 || rank > 7) return null
  return rank * 8 + file
}

export const fileOf = (sq: Square): number => sq & 7
export const rankOf = (sq: Square): number => sq >> 3

/** Light squares are those where file + rank is odd (h1 is light). */
export const isLightSquare = (sq: Square): boolean => ((sq & 7) + (sq >> 3)) % 2 === 1

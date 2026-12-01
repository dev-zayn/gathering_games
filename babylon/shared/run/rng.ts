// The run's one source of chance. Every draw is keyed by what it is for (the
// seed, then names and numbers), hashed into a mulberry32 stream: the same key
// always gives the same numbers, on every phone, so a room's race is fair.

/** A part of a key: the seed, a name ('deck', 'bazaar', …) or a number. */
export type Key = string | number

/** 32-bit FNV-1a over the key's text, then murmur3's finaliser to spread it. */
function hashKey(key: readonly Key[]): number {
  const text = key.join('|')
  let h = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  h ^= h >>> 16
  h = Math.imul(h, 0x85ebca6b)
  h ^= h >>> 13
  h = Math.imul(h, 0xc2b2ae35)
  h ^= h >>> 16
  return h >>> 0
}

/** A stream of numbers in [0, 1) for this key (mulberry32). */
export function streamOf(...key: Key[]): () => number {
  let a = hashKey(key)
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** A whole number in [0, n) from a stream. */
export const intFrom = (next: () => number, n: number): number => Math.floor(next() * n)

/** One whole number in [0, n) for this key. */
export const rollInt = (n: number, ...key: Key[]): number => intFrom(streamOf(...key), n)

/** A shuffled copy (Fisher–Yates) for this key; the input is left alone. */
export function shuffleSeeded<T>(list: readonly T[], ...key: Key[]): T[] {
  const next = streamOf(...key)
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = intFrom(next, i + 1)
    const a = out[i] as T
    out[i] = out[j] as T
    out[j] = a
  }
  return out
}

/** One element of a non-empty list, uniformly, from a stream. */
export function pickFrom<T>(next: () => number, list: readonly T[]): T {
  const item = list[intFrom(next, list.length)]
  if (item === undefined) throw new Error('pickFrom() on an empty list')
  return item
}

/** One choice by weight (weights > 0; at least one entry), from a stream. */
export function pickWeighted<T>(next: () => number, entries: readonly (readonly [T, number])[]): T {
  const sum = entries.reduce((s, [, w]) => s + w, 0)
  let roll = next() * sum
  for (const [choice, weight] of entries) {
    if (roll < weight) return choice
    roll -= weight
  }
  const last = entries[entries.length - 1]
  if (last === undefined) throw new Error('pickWeighted() on an empty list')
  return last[0]
}

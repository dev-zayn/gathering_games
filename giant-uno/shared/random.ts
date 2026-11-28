/** One element at random. Callers guarantee a non-empty list. */
export function pick<T>(list: readonly T[]): T {
  const item = list[Math.floor(Math.random() * list.length)]
  if (item === undefined) throw new Error('pick() on an empty list')
  return item
}

/** A shuffled copy (Fisher–Yates) — the input is left alone. */
export function shuffle<T>(list: readonly T[]): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const a = out[i] as T
    out[i] = out[j] as T
    out[j] = a
  }
  return out
}

/** A whole number of milliseconds in [min, max). */
export function between(min: number, max: number): number {
  return Math.floor(min + Math.random() * (max - min))
}

/**
 * A repeatable `Math.random` stand-in: the same seed, the same numbers
 * (FNV-1a over the seed, then mulberry32). A computer player rolls its
 * choices from one per situation, so a choice made once stays made.
 */
export function seeded(seed: string): () => number {
  let h = 0x811c9dc5
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  let a = h >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Every coin toss and the computer's every whim come from here, so a test can
// load the dice.

/** A fair whole number in [0, n) from the platform's crypto source. */
function cryptoInt(n: number): number {
  const word = new Uint32Array(1)
  // The largest multiple of n under 2^32: anything above it would favour the low numbers.
  const limit = Math.floor(0x1_0000_0000 / n) * n
  for (;;) {
    crypto.getRandomValues(word)
    const w = word[0] ?? 0
    if (w < limit) return w % n
  }
}

let source: (n: number) => number = cryptoInt

/** A whole number in [0, n). */
export const randomInt = (n: number): number => source(n)

/** One element at random. Callers guarantee a non-empty list. */
export function pick<T>(list: readonly T[]): T {
  const item = list[randomInt(list.length)]
  if (item === undefined) throw new Error('pick() on an empty list')
  return item
}

/** A shuffled copy (Fisher–Yates) — the input is left alone. */
export function shuffle<T>(list: readonly T[]): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    const a = out[i] as T
    out[i] = out[j] as T
    out[j] = a
  }
  return out
}

/** Tests load the dice: the source until the next call (null puts the fair one back). */
export function setRandomSource(next: ((n: number) => number) | null): void {
  source = next ?? cryptoInt
}

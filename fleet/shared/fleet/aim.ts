// How each of the computer's officers weighs the other's grid: a weight per cell
// (zero for any cell not unknown), read from `Knowledge` only. The heaviest cell is
// its next shot; its specials go over the heaviest X, 2 × 2, line or 3 × 3.

import { colOf, neighbours, rowOf, stepFrom } from './grid'
import { pickWith, slotsOf } from './layout'
import type { Rand } from './layout'
import { CELLS, UNIT_IDS, UNIT_LENGTH } from './types'
import type { Cell, Knowledge } from './types'

/** A weight per cell, CELLS long; zero where nothing would be learnt. */
export type Weights = number[]

/** A spot covering this many unsunk hits weighs TARGET_BONUS ** hits. */
const TARGET_BONUS = 30

/** The lengths of the crafts not yet sunk. */
export const afloatLengths = (k: Knowledge): number[] => UNIT_IDS.filter((u) => !k.sunk.includes(u)).map((u) => UNIT_LENGTH[u])

/** The cells hit on crafts not yet sunk. */
export function unsunkHits(k: Knowledge): Cell[] {
  const out: Cell[] = []
  k.cells.forEach((s, c) => {
    if (s === 'hit') out.push(c)
  })
  return out
}

const zeros = (): Weights => Array.from<number>({ length: CELLS }).fill(0)

/** Every unknown cell weighs one. */
function flat(k: Knowledge): Weights {
  return k.cells.map((s) => (s === 'unknown' ? 1 : 0))
}

/** The unknown cells beside an unsunk hit weigh one; null if there are none. */
function besideHits(k: Knowledge, hits: readonly Cell[]): Weights | null {
  const w = zeros()
  let any = false
  for (const h of hits) {
    for (const c of neighbours(h)) {
      if (k.cells[c] !== 'unknown') continue
      w[c] = 1
      any = true
    }
  }
  return any ? w : null
}

/** Weights kept only on the cells of found scans, if any of those weighs anything. */
function inFound(k: Knowledge, w: Weights): Weights {
  if (k.found.length === 0) return w
  const found = new Set(k.found.flat())
  const kept = w.map((x, c) => (found.has(c) ? x : 0))
  return kept.some((x) => x > 0) ? kept : w
}

/** الملازم: half the time beside a hit, otherwise anywhere unknown. */
export function lieutenantWeights(k: Knowledge, rand: Rand): Weights {
  const hits = unsunkHits(k)
  const near = hits.length > 0 && rand(2) === 0 ? besideHits(k, hits) : null
  return near ?? flat(k)
}

/**
 * الرائد: after a hit, the unknown cell at either end of a line of hits (else beside a
 * hit); hunting, a checkerboard whose spacing is the smallest craft afloat, inside a
 * found scan's cells when there is one.
 */
export function majorWeights(k: Knowledge): Weights {
  const hits = unsunkHits(k)
  if (hits.length > 0) {
    const w = zeros()
    let line = false
    for (const h of hits) {
      for (const [dr, dc] of [[0, 1], [0, -1], [1, 0], [-1, 0]] as const) {
        if (k.cells[stepFrom(h, -dr, -dc) ?? -1] !== 'hit') continue
        let c = stepFrom(h, dr, dc)
        while (c !== null && k.cells[c] === 'hit') c = stepFrom(c, dr, dc)
        if (c !== null && k.cells[c] === 'unknown') w[c] = 2
        line ||= c !== null && k.cells[c] === 'unknown'
      }
    }
    if (line) return w
    const near = besideHits(k, hits)
    if (near) return near
  }
  const m = Math.min(...afloatLengths(k))
  const w = k.cells.map((s, c) => (s !== 'unknown' ? 0 : (rowOf(c) + colOf(c)) % m === 0 ? 1 : 0.25))
  return inFound(k, w)
}

/**
 * الأدميرال: each unknown cell weighs how many spots of the crafts afloat could cover
 * it (no spot crosses a miss or a sunk craft). With unsunk hits, only the spots through
 * them count, each worth TARGET_BONUS per hit it covers; hunting, inside a found scan
 * first.
 */
export function admiralWeights(k: Knowledge): Weights {
  const targeting = k.cells.includes('hit')
  const w = zeros()
  for (const length of afloatLengths(k)) {
    for (const slot of slotsOf(length)) {
      let hits = 0
      let open = true
      for (const c of slot.cells) {
        const s = k.cells[c]
        if (s === 'miss' || s === 'sunk') open = false
        else if (s === 'hit') hits++
      }
      if (!open || (targeting && hits === 0) || hits === length) continue
      const weight = targeting ? TARGET_BONUS ** hits : 1
      for (const c of slot.cells) if (k.cells[c] === 'unknown') w[c] = (w[c] ?? 0) + weight
    }
  }
  return targeting ? w : inFound(k, w)
}

/** The heaviest cell (ties picked by `rand`), or null when nothing weighs anything. */
export function heaviest(w: Weights, rand: Rand): Cell | null {
  const top = Math.max(...w)
  if (!(top > 0)) return null
  const best: Cell[] = []
  w.forEach((x, c) => {
    if (x >= top * (1 - 1e-9)) best.push(c)
  })
  return pickWith(rand, best)
}

// The computer's three officers (RULES.md, "The computer"): each attack a function
// of `Knowledge` alone (never the hidden fleet) and the attacker's own state, and
// always one `checkAttack` allows. Its fleet: a random layout.

import { admiralWeights, heaviest, lieutenantWeights, majorWeights, unsunkHits } from './aim'
import type { Weights } from './aim'
import { blastFits, patternOf, raidPath } from './attack'
import type { UsesLeft } from './attack'
import type { Level } from './data'
import { ALL_CELLS, neighbours } from './grid'
import { cellsOf, pickWith, randomLayout } from './layout'
import type { Rand } from './layout'
import type { Attack, Cell, Knowledge, Layout, Mode, UnitId } from './types'

/** What the computer knows of itself when it attacks. */
export interface BotOptions {
  level: Level
  mode: Mode
  /** Its specials' uses left. */
  uses: UsesLeft
  /** Its own crafts still afloat. */
  afloat: readonly UnitId[]
  /** It already used a special this turn. */
  specialUsed: boolean
  rand: Rand
}

/** A scan goes only over a 3 × 3 with at least this many unknown cells. */
const SCAN_MIN_UNKNOWN = 6
/** Along a raid, each unknown cell counts this much less than the one before. */
const RAID_FADE = 0.8

/** Every raid: from each end of each row and of each column. */
const RAIDS: readonly { attack: Attack; path: readonly Cell[] }[] = ALL_CELLS.flatMap((cell) =>
  (['h', 'v'] as const).flatMap((dir) => {
    const path = raidPath(cell, dir)
    return path ? [{ attack: { weapon: 'raid' as const, cell, dir }, path }] : []
  }),
)

function weightsOf(k: Knowledge, level: Level, rand: Rand): Weights {
  if (level === 'easy') return lieutenantWeights(k, rand)
  if (level === 'medium') return majorWeights(k)
  return admiralWeights(k)
}

interface Option {
  attack: Attack
  value: number
}

/** The best of the specials this attack may use, over the heaviest cells, or null. */
function bestSpecial(k: Knowledge, w: Weights, o: BotOptions): Attack | null {
  const top = Math.max(...w)
  if (!(top > 0)) return null
  const unknown = (c: Cell): boolean => k.cells[c] === 'unknown'
  const worth = (cells: readonly Cell[]): number => cells.reduce((sum, c) => sum + (unknown(c) ? (w[c] ?? 0) / top : 0), 0)
  const afloat = (u: UnitId): boolean => o.afloat.includes(u)
  const options: Option[] = []
  const best = (list: Option[]): void => {
    const most = Math.max(...list.map((x) => x.value))
    if (most > 0) options.push(pickWith(o.rand, list.filter((x) => x.value >= most * (1 - 1e-9))))
  }
  if (o.uses.salvo > 0 && afloat('battleship')) {
    const list = ALL_CELLS.filter(unknown).map((cell) => ({ attack: { weapon: 'salvo' as const, cell }, value: 0 }))
    for (const x of list) x.value = worth(patternOf(x.attack))
    best(list)
  }
  if (o.uses.blast > 0 && afloat('tank')) {
    const list = ALL_CELLS.filter(blastFits).map((cell) => ({ attack: { weapon: 'blast' as const, cell }, value: 0 }))
    for (const x of list) x.value = worth(patternOf(x.attack))
    best(list)
  }
  if (o.uses.raid > 0 && afloat('attackPlane')) {
    best(
      RAIDS.map(({ attack, path }) => {
        let value = 0
        let fade = 1
        for (const c of path.filter(unknown)) {
          value += ((w[c] ?? 0) / top) * fade
          fade *= RAID_FADE
        }
        return { attack, value }
      }),
    )
  }
  if (options.length > 0) {
    const most = Math.max(...options.map((x) => x.value))
    return pickWith(o.rand, options.filter((x) => x.value >= most * (1 - 1e-9))).attack
  }
  // A scan only while hunting: nothing hit and no found scan to search yet.
  if (o.afloat.length === 0 || unsunkHits(k).length > 0 || k.found.length > 0) return null
  const scans = ALL_CELLS.map((cell) => ({ attack: { weapon: 'scan' as const, cell }, value: 0 }))
  for (const x of scans) {
    const cells = patternOf(x.attack)
    x.value = cells.filter(unknown).length >= SCAN_MIN_UNKNOWN ? worth(cells) : 0
  }
  best(scans)
  return options[0]?.attack ?? null
}

/**
 * The computer's next attack, from what it knows: الملازم (`easy`) fires at random,
 * after a hit beside it half the time; الرائد (`medium`) hunts on a checkerboard and
 * follows a line of hits; الأدميرال (`hard`) fires where the most spots of the crafts
 * afloat agree, around unsunk hits first. In the advanced game, while no special was
 * used this turn, it uses the best special it may (the salvo, the blast or the raid
 * over the heaviest cells; else a scan when hunting); الملازم only half the time. Only
 * ever an attack `checkAttack` allows on a grid `k` was learnt from.
 */
export function botAttack(k: Knowledge, o: BotOptions): Attack {
  const w = weightsOf(k, o.level, o.rand)
  if (o.mode === 'advanced' && !o.specialUsed && (o.level !== 'easy' || o.rand(2) === 0)) {
    const special = bestSpecial(k, w, o)
    if (special) return special
  }
  const cell = heaviest(w, o.rand) ?? k.cells.indexOf('unknown')
  return { weapon: 'shot', cell: Math.max(0, cell) }
}

/** How many pairs of cells of different crafts touch side by side. */
function touching(layout: Layout): number {
  const owner = new Map<Cell, UnitId>()
  for (const p of layout) for (const c of cellsOf(p)) owner.set(c, p.unit)
  let pairs = 0
  for (const [c, unit] of owner) {
    for (const n of neighbours(c)) if (n > c && owner.has(n) && owner.get(n) !== unit) pairs++
  }
  return pairs
}

/** How many layouts الأدميرال draws to keep the one whose crafts touch least. */
const ADMIRAL_DRAWS = 6

/**
 * The computer's fleet: a random valid layout; الأدميرال (`hard`) draws a few and keeps
 * the one whose crafts touch least (spread apart, harder to find from one another).
 */
export function botLayout(rand: Rand, level: Level = 'medium'): Layout {
  if (level !== 'hard') return randomLayout(rand)
  let best = randomLayout(rand)
  for (let i = 1; i < ADMIRAL_DRAWS && touching(best) > 0; i++) {
    const next = randomLayout(rand)
    if (touching(next) < touching(best)) best = next
  }
  return best
}

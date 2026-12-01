// The attacks (RULES.md, "Attacks"): the cells each would cover, whether one is
// allowed (from untrusted JSON, with the Arabic refusal), and what it finds on a
// fleet. Pure: nothing here changes its input.

import { ERRORS } from './data'
import { colOf, isCell, rowOf, squareAround, stepFrom } from './grid'
import { cellsOf, cellsOfLayout } from './layout'
import { CELLS, SIZE, SPECIAL_UNIT, UNIT_IDS } from './types'
import type { Attack, Cell, Dir, Layout, Mode, Outcome, Strike, UnitId, Weapon } from './types'

/** The uses LEFT of each limited special (they start at `SPECIAL_USES`). */
export interface UsesLeft {
  salvo: number
  raid: number
  blast: number
}

/** What decides whether an attack is allowed, besides the attack. */
export interface AttackContext {
  mode: Mode
  /** CELLS long: the cells of the target's grid struck already. */
  struck: readonly boolean[]
  /** The specials' uses left. */
  uses: UsesLeft
  /** The attacker's own crafts still afloat. */
  afloat: readonly UnitId[]
  /** A special was already used this turn. */
  specialUsed: boolean
}

export const WEAPONS: readonly Weapon[] = ['shot', 'salvo', 'raid', 'blast', 'scan']

const isWeapon = (v: unknown): v is Weapon => typeof v === 'string' && (WEAPONS as readonly string[]).includes(v)

/**
 * The way a raid from `cell` takes when none is given: along the row from a cell on
 * column 1 or 9 (so a corner runs along its row), down or up the column from row A or
 * I; null for a cell on no edge.
 */
export function raidDirOf(cell: Cell): Dir | null {
  if (colOf(cell) === 0 || colOf(cell) === SIZE - 1) return 'h'
  if (rowOf(cell) === 0 || rowOf(cell) === SIZE - 1) return 'v'
  return null
}

/**
 * A raid's path, in the order it flies: from `cell` along `dir`, away from the edge
 * it starts on, across the whole grid. Null when `cell` is not on an edge that way
 * (`h` needs column 1 or 9, `v` row A or I).
 */
export function raidPath(cell: Cell, dir: Dir): Cell[] | null {
  if (!isCell(cell)) return null
  const at = dir === 'h' ? colOf(cell) : rowOf(cell)
  if (at !== 0 && at !== SIZE - 1) return null
  const step = (at === 0 ? 1 : -1) * (dir === 'h' ? 1 : SIZE)
  return Array.from({ length: SIZE }, (_, i) => cell + i * step)
}

/** Whether a blast's 2 × 2 from `cell` (its top-left) is wholly on the grid. */
export const blastFits = (cell: Cell): boolean => isCell(cell) && colOf(cell) < SIZE - 1 && rowOf(cell) < SIZE - 1

const X: readonly (readonly [number, number])[] = [
  [0, 0],
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1],
]
const SQUARE: readonly (readonly [number, number])[] = [
  [0, 0],
  [0, 1],
  [1, 0],
  [1, 1],
]

function offsets(cell: Cell, list: readonly (readonly [number, number])[]): Cell[] {
  const out: Cell[] = []
  for (const [dr, dc] of list) {
    const c = stepFrom(cell, dr, dc)
    if (c !== null) out.push(c)
  }
  return out
}

/**
 * The cells an attack would cover, for the aim's preview: a shot its cell; a salvo
 * its centre then the diagonals on the grid; a blast its 2 × 2 (clipped at the edge);
 * a scan the 3 × 3 on the grid, row by row; a raid its whole path from its start cell
 * (none when it cannot start there). Off the grid: none.
 */
export function patternOf(attack: Attack): Cell[] {
  const { cell } = attack
  if (!isCell(cell)) return []
  switch (attack.weapon) {
    case 'shot':
      return [cell]
    case 'salvo':
      return offsets(cell, X)
    case 'blast':
      return offsets(cell, SQUARE)
    case 'scan':
      return squareAround(cell)
    case 'raid': {
      const dir = attack.dir ?? raidDirOf(cell)
      const path = dir ? raidPath(cell, dir) : null
      return path ?? []
    }
  }
}

/**
 * An attack from untrusted JSON, allowed in `ctx`, or every refusal of RULES.md with
 * its Arabic words. Classic allows only shots; a special needs the advanced game, no
 * other special this turn, its craft afloat (the scan any craft) and uses left. A shot
 * and a salvo's centre must not be struck before; a blast needs its whole 2 × 2 on the
 * grid, a raid an edge cell (its `dir` may be left out where the edge decides it). An
 * attack that would strike no cell not struck before is refused too. The attack comes
 * back clean: `dir` only on a raid, always there.
 */
export function checkAttack(raw: unknown, ctx: AttackContext): Attack | { error: string } {
  if (typeof raw !== 'object' || raw === null) return { error: ERRORS.unavailable }
  const { weapon, cell, dir } = raw as Record<string, unknown>
  if (!isWeapon(weapon)) return { error: ERRORS.unavailable }
  if (!isCell(cell)) return { error: ERRORS.offGrid }
  const struck = (c: Cell): boolean => ctx.struck[c] === true
  if (weapon === 'shot') return struck(cell) ? { error: ERRORS.struck } : { weapon, cell }

  if (ctx.mode !== 'advanced') return { error: ERRORS.unavailable }
  if (ctx.specialUsed) return { error: ERRORS.oneSpecial }
  if (weapon === 'scan') return ctx.afloat.length > 0 ? { weapon, cell } : { error: ERRORS.unavailable }
  if (!ctx.afloat.includes(SPECIAL_UNIT[weapon])) return { error: ERRORS.unavailable }
  if (!(ctx.uses[weapon] > 0)) return { error: ERRORS.noUses }

  let attack: Attack
  if (weapon === 'raid') {
    const way = dir === undefined ? raidDirOf(cell) : dir
    if ((way !== 'h' && way !== 'v') || !raidPath(cell, way)) return { error: ERRORS.raidEdge }
    attack = { weapon, cell, dir: way }
  } else {
    if (weapon === 'blast' && !blastFits(cell)) return { error: ERRORS.blastRoom }
    if (weapon === 'salvo' && struck(cell)) return { error: ERRORS.struck }
    attack = { weapon, cell }
  }
  return patternOf(attack).every(struck) ? { error: ERRORS.struck } : attack
}

/**
 * What an allowed attack finds on `layout`, given the cells `struck` before it. A salvo
 * and a blast skip cells struck before; a raid passes over them and stops at the first
 * craft's cell not hit before (a hit); a scan strikes nothing and says whether a craft's
 * cell not yet hit lies in its 3 × 3. `sunk` names the crafts whose last cell this
 * attack hit, in the order they sank, with their cells.
 */
export function resolve(layout: Layout, struck: readonly boolean[], attack: Attack): Outcome {
  const occupied = cellsOfLayout(layout)
  const before = (c: Cell): boolean => struck[c] === true
  const strikes: Strike[] = []
  const clean: Attack =
    attack.weapon === 'raid'
      ? { weapon: 'raid', cell: attack.cell, dir: attack.dir ?? raidDirOf(attack.cell) ?? 'h' }
      : { weapon: attack.weapon, cell: attack.cell }
  if (clean.weapon === 'scan') {
    const cells = squareAround(clean.cell)
    const found = cells.some((c) => occupied.has(c) && !before(c))
    return { attack: clean, strikes, sunk: [], scan: { found, cells } }
  }
  for (const c of patternOf(clean)) {
    if (clean.weapon === 'shot') {
      strikes.push({ cell: c, hit: occupied.has(c) })
    } else if (!before(c)) {
      const hit = occupied.has(c)
      strikes.push({ cell: c, hit })
      if (hit && clean.weapon === 'raid') break
    }
  }
  const at = new Map<Cell, number>()
  strikes.forEach((s, i) => at.set(s.cell, i))
  const sunk: { unit: UnitId; cells: Cell[]; i: number }[] = []
  for (const p of layout) {
    const cells = cellsOf(p)
    if (!cells.every((c) => before(c) || at.has(c)) || cells.every(before)) continue
    sunk.push({ unit: p.unit, cells, i: Math.max(...cells.map((c) => at.get(c) ?? -1)) })
  }
  sunk.sort((a, b) => a.i - b.i)
  return { attack: clean, strikes, sunk: sunk.map(({ unit, cells }) => ({ unit, cells })) }
}

/** The struck cells after an outcome (a new list). */
export function markStruck(struck: readonly boolean[], outcome: Outcome): boolean[] {
  const next = Array.from({ length: CELLS }, (_, c) => struck[c] === true)
  for (const s of outcome.strikes) next[s.cell] = true
  return next
}

/** The crafts of `layout` with a cell not yet struck, biggest first. */
export function afloatOf(layout: Layout, struck: readonly boolean[]): UnitId[] {
  const afloat = new Set(layout.filter((p) => cellsOf(p).some((c) => struck[c] !== true)).map((p) => p.unit))
  return UNIT_IDS.filter((u) => afloat.has(u))
}

/** Whether every craft of `layout` is sunk. */
export const fleetSunk = (layout: Layout, struck: readonly boolean[]): boolean => afloatOf(layout, struck).length === 0

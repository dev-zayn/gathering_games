// Shared by the fleet's tests: a seeded `rand`, layouts by hand, a grid struck at
// given cells, and a whole battle of the computer against a random fleet.

import {
  CELLS,
  SPECIAL_USES,
  UNIT_IDS,
  botAttack,
  checkAttack,
  emptyKnowledge,
  fleetSunk,
  learn,
  markStruck,
  parseCellName,
  randomLayout,
  resolve,
} from '../shared/fleet'
import type { Attack, AttackContext, Cell, Knowledge, Layout, Level, Mode, Outcome, Rand, UnitId, UsesLeft } from '../shared/fleet'

/** mulberry32: a small seeded generator of floats in [0, 1). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** A seeded `rand(n)`: a whole number in [0, n). */
export function seeded(seed: number): Rand {
  const next = mulberry32(seed)
  return (n) => Math.floor(next() * n)
}

/** A cell by its name; throws on a bad one. */
export function at(name: string): Cell {
  const c = parseCellName(name)
  if (c === null) throw new Error(`no cell ${name}`)
  return c
}

/** Cells by their names. */
export const cells = (...names: string[]): Cell[] => names.map(at)

/** A grid struck at these cells. */
export function struckAt(list: readonly Cell[]): boolean[] {
  const out = Array.from<boolean>({ length: CELLS }).fill(false)
  for (const c of list) out[c] = true
  return out
}

/**
 * A fixed fleet (rows A–E):
 *   battleship A1–A5 h, attackPlane C1–F1 v, spyPlane C3–C5 h, fighter E5–G5 v, tank I8–I9 h.
 */
export const FLEET: Layout = [
  { unit: 'battleship', cell: at('A1'), dir: 'h' },
  { unit: 'attackPlane', cell: at('C1'), dir: 'v' },
  { unit: 'spyPlane', cell: at('C3'), dir: 'h' },
  { unit: 'fighter', cell: at('E5'), dir: 'v' },
  { unit: 'tank', cell: at('I8'), dir: 'h' },
]

export const fullUses = (): UsesLeft => ({ ...SPECIAL_USES })

/** A context where everything is allowed: advanced, nothing struck, all afloat. */
export function ctxOf(o: Partial<AttackContext> = {}): AttackContext {
  return {
    mode: 'advanced',
    struck: struckAt([]),
    uses: fullUses(),
    afloat: [...UNIT_IDS],
    specialUsed: false,
    ...o,
  }
}

export interface Battle {
  attacks: number
  turns: number
  specials: number
  /** The slowest of the computer's decisions, in ms. */
  slowest: number
}

export interface BattleHooks {
  /** Each attack before it is made, with the context it is made in and the true struck grid. */
  attack?: (a: Attack, ctx: AttackContext, k: Knowledge) => void
  outcome?: (o: Outcome, struckBefore: readonly boolean[]) => void
}

/**
 * The computer of `level` against a random fleet until it sinks: one attack a turn
 * in classic, three (one special at most) in advanced. Its own crafts sink now and
 * then as the battle goes (in advanced), to test its specials' needs. The bot sees
 * only its Knowledge. Throws on a refused attack.
 */
export function battle(level: Level, mode: Mode, seed: number, hooks: BattleHooks = {}): Battle {
  const layout = randomLayout(seeded(seed))
  const rand = seeded(seed ^ 0x5bd1e995)
  let struck = Array.from<boolean>({ length: CELLS }).fill(false)
  let k = emptyKnowledge()
  const uses = fullUses()
  const afloat: UnitId[] = [...UNIT_IDS]
  const result: Battle = { attacks: 0, turns: 0, specials: 0, slowest: 0 }
  while (!fleetSunk(layout, struck)) {
    result.turns++
    let specialUsed = false
    for (let i = 0; i < (mode === 'classic' ? 1 : 3) && !fleetSunk(layout, struck); i++) {
      const ctx: AttackContext = { mode, struck, uses: { ...uses }, afloat: [...afloat], specialUsed }
      const started = performance.now()
      const a = botAttack(k, { level, mode, uses: { ...uses }, afloat: [...afloat], specialUsed, rand })
      result.slowest = Math.max(result.slowest, performance.now() - started)
      hooks.attack?.(a, ctx, k)
      const checked = checkAttack(a, ctx)
      if ('error' in checked) throw new Error(`refused ${JSON.stringify(a)}: ${checked.error}`)
      const outcome = resolve(layout, struck, checked)
      hooks.outcome?.(outcome, struck)
      struck = markStruck(struck, outcome)
      k = learn(k, outcome)
      if (checked.weapon !== 'shot') {
        specialUsed = true
        result.specials++
        if (checked.weapon !== 'scan') uses[checked.weapon]--
      }
      result.attacks++
      if (result.attacks > 400) throw new Error('the battle never ends')
    }
    if (mode === 'advanced' && afloat.length > 1 && rand(6) === 0) afloat.splice(rand(afloat.length), 1)
  }
  return result
}

// The computer's officers: 500 seeded battles each, in both games, with never a
// refused attack nor a struck cell struck again; the admiral beats the major, the
// major the lieutenant; what each does after a hit; its fleet.

import { describe, expect, test } from 'bun:test'
import { CELLS, LEVELS, botAttack, botLayout, cellsOf, colOf, emptyKnowledge, learn, markStruck, neighbours, parseLayout, randomLayout, resolve, rowOf } from '../shared/fleet'
import type { Attack, BotOptions, Knowledge, Layout, Level, Mode, UnitId } from '../shared/fleet'
import { FLEET, at, battle, cells, fullUses, seeded, struckAt } from './fleet-helpers'

const MODES: readonly Mode[] = ['classic', 'advanced']
const BATTLES = 500

const options = (o: Partial<BotOptions> = {}): BotOptions => ({
  level: 'hard',
  mode: 'classic',
  uses: fullUses(),
  afloat: ['battleship', 'attackPlane', 'spyPlane', 'fighter', 'tank'],
  specialUsed: false,
  rand: seeded(1),
  ...o,
})

/** What the attacker knows after these attacks on `fleet`. */
function knowingOf(fleet: Layout, ...attacks: Attack[]): Knowledge {
  let k = emptyKnowledge()
  let struck = struckAt([])
  for (const a of attacks) {
    const o = resolve(fleet, struck, a)
    struck = markStruck(struck, o)
    k = learn(k, o)
  }
  return k
}

const knowing = (...attacks: Attack[]): Knowledge => knowingOf(FLEET, ...attacks)

const shot = (name: string): Attack => ({ weapon: 'shot', cell: at(name) })

describe.each([...MODES])('%s: 500 seeded battles against random fleets', (mode) => {
  test.each([...LEVELS])('%s: never a refused attack, never a struck cell again', (level) => {
    let repeats = 0
    for (let seed = 1; seed <= BATTLES; seed++) {
      battle(level, mode, seed, {
        attack: (a, ctx) => {
          if ((a.weapon === 'shot' || a.weapon === 'salvo') && ctx.struck[a.cell]) repeats++
          if (mode === 'classic' && a.weapon !== 'shot') repeats++
        },
        outcome: (o, before) => {
          for (const s of o.strikes) if (before[s.cell]) repeats++
        },
      })
    }
    expect(repeats).toBe(0)
  })
})

/** The average attacks to sink a random fleet, over BATTLES seeds. */
function average(level: Level, mode: Mode): number {
  let attacks = 0
  for (let seed = 1; seed <= BATTLES; seed++) attacks += battle(level, mode, seed).attacks
  return attacks / BATTLES
}

describe('who sinks a fleet sooner', () => {
  test.each([...MODES])('%s: the admiral, then the major, then the lieutenant', (mode) => {
    const [easy, medium, hard] = LEVELS.map((level) => average(level, mode))
    console.log(`${mode}: attacks to sink a random fleet: easy ${easy?.toFixed(2) ?? ''}, medium ${medium?.toFixed(2) ?? ''}, hard ${hard?.toFixed(2) ?? ''}`)
    expect(hard).toBeLessThan(medium ?? 0)
    expect(medium).toBeLessThan(easy ?? 0)
  })

  test('every officer decides well within 30 ms', () => {
    for (const level of LEVELS) {
      for (const mode of MODES) {
        let slowest = 0
        for (let seed = 1; seed <= 50; seed++) slowest = Math.max(slowest, battle(level, mode, seed).slowest)
        expect(slowest).toBeLessThan(30)
      }
    }
  })
})

describe('the computer reads only what it knows', () => {
  test('the same knowledge and dice, the same attack, whatever the hidden fleet', () => {
    const moved: Layout = FLEET.map((p) => (p.unit === 'tank' ? { ...p, cell: at('H1') } : p))
    const k = knowingOf(FLEET, shot('A3'), shot('B1'))
    const same = knowingOf(moved, shot('A3'), shot('B1'))
    expect(same).toEqual(k)
    for (const level of LEVELS) {
      for (const mode of MODES) {
        const a = botAttack(k, options({ level, mode, rand: seeded(9) }))
        expect(botAttack(same, options({ level, mode, rand: seeded(9) }))).toEqual(a)
      }
    }
  })

  test('never touches its knowledge', () => {
    const k = knowing(shot('A3'), { weapon: 'scan', cell: at('H8') })
    const copy = structuredClone(k)
    for (const level of LEVELS) for (const mode of MODES) botAttack(k, options({ level, mode }))
    expect(k).toEqual(copy)
  })
})

describe('after a hit', () => {
  test('the admiral fires beside a lone hit', () => {
    const k = knowing(shot('E5'))
    for (let seed = 1; seed <= 20; seed++) {
      expect(neighbours(at('E5'))).toContain(botAttack(k, options({ rand: seeded(seed) })).cell)
    }
  })

  test('the major follows a line of hits to its ends', () => {
    const k = knowing(shot('A2'), shot('A3'))
    for (let seed = 1; seed <= 20; seed++) {
      expect(cells('A1', 'A4')).toContain(botAttack(k, options({ level: 'medium', rand: seeded(seed) })).cell)
    }
  })

  test('the major hunts on a checkerboard; with the tank sunk, every third diagonal', () => {
    for (let seed = 1; seed <= 20; seed++) {
      const c = botAttack(emptyKnowledge(), options({ level: 'medium', rand: seeded(seed) })).cell
      expect((rowOf(c) + colOf(c)) % 2).toBe(0)
    }
    const k = knowing(shot('I8'), shot('I9'))
    for (let seed = 1; seed <= 20; seed++) {
      const c = botAttack(k, options({ level: 'medium', rand: seeded(seed) })).cell
      expect((rowOf(c) + colOf(c)) % 3).toBe(0)
    }
  })

  test('the admiral searches a found scan before anywhere else', () => {
    const k = knowing({ weapon: 'scan', cell: at('H8') })
    expect(k.found).toHaveLength(1)
    for (let seed = 1; seed <= 20; seed++) expect(k.found[0]).toContain(botAttack(k, options({ rand: seeded(seed) })).cell)
  })
})

describe('the specials', () => {
  test('one when it may; a shot once the turn has had its special', () => {
    for (const level of ['medium', 'hard'] as Level[]) {
      expect(botAttack(emptyKnowledge(), options({ level, mode: 'advanced' })).weapon).not.toBe('shot')
      expect(botAttack(emptyKnowledge(), options({ level, mode: 'advanced', specialUsed: true })).weapon).toBe('shot')
    }
  })

  test('each only while its craft is afloat and it has uses left', () => {
    const k = knowing(shot('E5'))
    const only = (afloat: UnitId[], uses = fullUses()): Attack => botAttack(k, options({ mode: 'advanced', afloat, uses }))
    expect(['salvo', 'blast', 'raid']).toContain(only(['battleship', 'attackPlane', 'tank']).weapon)
    expect(only(['battleship']).weapon).toBe('salvo')
    expect(only(['tank']).weapon).toBe('blast')
    expect(only(['attackPlane']).weapon).toBe('raid')
    expect(only(['battleship', 'tank'], { salvo: 0, raid: 2, blast: 0 }).weapon).toBe('shot')
  })

  test('a scan only while hunting, once the others are spent', () => {
    const spent = { salvo: 0, raid: 0, blast: 0 }
    expect(botAttack(emptyKnowledge(), options({ mode: 'advanced', uses: spent })).weapon).toBe('scan')
    expect(botAttack(knowing(shot('E5')), options({ mode: 'advanced', uses: spent })).weapon).toBe('shot')
    expect(botAttack(knowing({ weapon: 'scan', cell: at('B2') }), options({ mode: 'advanced', uses: spent })).weapon).toBe('shot')
    expect(botAttack(emptyKnowledge(), options({ mode: 'advanced', uses: spent, afloat: [] })).weapon).toBe('shot')
  })

  test('the lieutenant uses one about half the time', () => {
    let specials = 0
    for (let seed = 1; seed <= 200; seed++) {
      if (botAttack(emptyKnowledge(), options({ level: 'easy', mode: 'advanced', rand: seeded(seed) })).weapon !== 'shot') specials++
    }
    expect(specials).toBeGreaterThan(60)
    expect(specials).toBeLessThan(140)
  })
})

/** Pairs of cells of different crafts side by side. */
function touching(layout: Layout): number {
  const owner = new Map<number, UnitId>()
  for (const p of layout) for (const c of cellsOf(p)) owner.set(c, p.unit)
  let pairs = 0
  for (const [c, unit] of owner) for (const n of neighbours(c)) if (n > c && owner.has(n) && owner.get(n) !== unit) pairs++
  return pairs
}

describe('botLayout', () => {
  test('always valid, every officer', () => {
    for (const level of LEVELS) {
      for (let seed = 1; seed <= 300; seed++) {
        const layout = botLayout(seeded(seed), level)
        expect(parseLayout(layout)).toEqual(layout)
      }
    }
  })

  test('the admiral spreads his crafts apart', () => {
    let spread = 0
    let plain = 0
    for (let seed = 1; seed <= 300; seed++) {
      spread += touching(botLayout(seeded(seed), 'hard'))
      plain += touching(randomLayout(seeded(seed)))
    }
    expect(spread).toBeLessThan(plain / 2)
    expect(botLayout(seeded(5))).toEqual(randomLayout(seeded(5)))
    expect(CELLS).toBe(81)
  })
})

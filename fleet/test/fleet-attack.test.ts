// The attacks: each weapon's cells, what it finds on a fleet (skipping, passing
// over, sinking), and every refusal.

import { describe, expect, test } from 'bun:test'
import { ERRORS, afloatOf, checkAttack, fleetSunk, markStruck, patternOf, raidDirOf, resolve } from '../shared/fleet'
import type { Attack, Dir, Layout } from '../shared/fleet'
import { FLEET, at, cells, ctxOf, struckAt } from './fleet-helpers'

const raid = (name: string, dir?: Dir): Attack => (dir ? { weapon: 'raid', cell: at(name), dir } : { weapon: 'raid', cell: at(name) })
const row = (letter: string, from: number, to: number): number[] => {
  const step = from <= to ? 1 : -1
  return Array.from({ length: Math.abs(to - from) + 1 }, (_, i) => at(`${letter}${String(from + i * step)}`))
}
const column = (col: number, from: string, to: string): number[] => {
  const letters = 'ABCDEFGHI'
  const a = letters.indexOf(from)
  const b = letters.indexOf(to)
  const step = a <= b ? 1 : -1
  return Array.from({ length: Math.abs(b - a) + 1 }, (_, i) => at(`${letters[a + i * step] ?? '?'}${String(col)}`))
}

describe('patternOf', () => {
  test('a shot: its cell; off the grid: nothing', () => {
    expect(patternOf({ weapon: 'shot', cell: at('E5') })).toEqual([at('E5')])
    expect(patternOf({ weapon: 'shot', cell: 81 })).toEqual([])
  })

  test('a salvo: the centre, then its diagonals on the grid', () => {
    expect(patternOf({ weapon: 'salvo', cell: at('E5') })).toEqual(cells('E5', 'D4', 'D6', 'F4', 'F6'))
    expect(patternOf({ weapon: 'salvo', cell: at('A1') })).toEqual(cells('A1', 'B2'))
    expect(patternOf({ weapon: 'salvo', cell: at('A5') })).toEqual(cells('A5', 'B4', 'B6'))
    expect(patternOf({ weapon: 'salvo', cell: at('I9') })).toEqual(cells('I9', 'H8'))
  })

  test('a blast: the 2 × 2 from its top-left, clipped at the edge', () => {
    expect(patternOf({ weapon: 'blast', cell: at('E5') })).toEqual(cells('E5', 'E6', 'F5', 'F6'))
    expect(patternOf({ weapon: 'blast', cell: at('E9') })).toEqual(cells('E9', 'F9'))
    expect(patternOf({ weapon: 'blast', cell: at('I3') })).toEqual(cells('I3', 'I4'))
    expect(patternOf({ weapon: 'blast', cell: at('I9') })).toEqual(cells('I9'))
  })

  test('a scan: the 3 × 3 on the grid', () => {
    expect(patternOf({ weapon: 'scan', cell: at('E5') })).toHaveLength(9)
    expect(patternOf({ weapon: 'scan', cell: at('A1') })).toEqual(cells('A1', 'A2', 'B1', 'B2'))
    expect(patternOf({ weapon: 'scan', cell: at('I5') })).toHaveLength(6)
  })

  test('a raid: the whole path from its start, away from its edge; a corner either way', () => {
    expect(patternOf(raid('E1', 'h'))).toEqual(row('E', 1, 9))
    expect(patternOf(raid('E9', 'h'))).toEqual(row('E', 9, 1))
    expect(patternOf(raid('A5', 'v'))).toEqual(column(5, 'A', 'I'))
    expect(patternOf(raid('I5', 'v'))).toEqual(column(5, 'I', 'A'))
    expect(patternOf(raid('A1', 'h'))).toEqual(row('A', 1, 9))
    expect(patternOf(raid('A1', 'v'))).toEqual(column(1, 'A', 'I'))
    expect(patternOf(raid('A9', 'h'))).toEqual(row('A', 9, 1))
    expect(patternOf(raid('A9', 'v'))).toEqual(column(9, 'A', 'I'))
    expect(patternOf(raid('I1', 'h'))).toEqual(row('I', 1, 9))
    expect(patternOf(raid('I1', 'v'))).toEqual(column(1, 'I', 'A'))
    expect(patternOf(raid('I9', 'h'))).toEqual(row('I', 9, 1))
    expect(patternOf(raid('I9', 'v'))).toEqual(column(9, 'I', 'A'))
  })

  test('a raid with no way takes the one its edge gives; none from inside or the wrong way', () => {
    expect(patternOf(raid('E1'))).toEqual(row('E', 1, 9))
    expect(patternOf(raid('A5'))).toEqual(column(5, 'A', 'I'))
    expect([raidDirOf(at('E1')), raidDirOf(at('A5')), raidDirOf(at('A1')), raidDirOf(at('E5'))]).toEqual(['h', 'v', 'h', null])
    expect(patternOf(raid('E5', 'h'))).toEqual([])
    expect(patternOf(raid('E1', 'v'))).toEqual([])
    expect(patternOf(raid('A5', 'h'))).toEqual([])
  })
})

const hits = (o: { strikes: { cell: number; hit: boolean }[] }): [string, boolean][] =>
  o.strikes.map((s) => [`${'ABCDEFGHI'[Math.floor(s.cell / 9)] ?? '?'}${String((s.cell % 9) + 1)}`, s.hit])

describe('resolve', () => {
  const none = struckAt([])

  test('a shot: a miss or a hit', () => {
    expect(resolve(FLEET, none, { weapon: 'shot', cell: at('B1') })).toEqual({ attack: { weapon: 'shot', cell: at('B1') }, strikes: [{ cell: at('B1'), hit: false }], sunk: [] })
    expect(hits(resolve(FLEET, none, { weapon: 'shot', cell: at('A3') }))).toEqual([['A3', true]])
  })

  test('a salvo skips the cells struck before', () => {
    const o = resolve(FLEET, struckAt(cells('B2')), { weapon: 'salvo', cell: at('C3') })
    expect(hits(o)).toEqual([['C3', true], ['B4', false], ['D2', false], ['D4', false]])
  })

  test('a blast skips the cells struck before', () => {
    const o = resolve(FLEET, struckAt(cells('C5')), { weapon: 'blast', cell: at('C4') })
    expect(hits(o)).toEqual([['C4', true], ['D4', false], ['D5', false]])
  })

  test('a raid stops at the first craft, misses before it', () => {
    expect(hits(resolve(FLEET, none, raid('C9', 'h')))).toEqual([['C9', false], ['C8', false], ['C7', false], ['C6', false], ['C5', true]])
    expect(hits(resolve(FLEET, none, raid('E1', 'h')))).toEqual([['E1', true]])
  })

  test('a raid from each corner, both ways', () => {
    expect(hits(resolve(FLEET, none, raid('A1', 'h')))).toEqual([['A1', true]])
    expect(hits(resolve(FLEET, none, raid('A1', 'v')))).toEqual([['A1', true]])
    expect(hits(resolve(FLEET, none, raid('A9', 'h')))).toEqual([['A9', false], ['A8', false], ['A7', false], ['A6', false], ['A5', true]])
    expect(resolve(FLEET, none, raid('A9', 'v')).strikes.map((s) => s.hit)).toEqual([...Array<boolean>(8).fill(false), true])
    expect(hits(resolve(FLEET, none, raid('I1', 'h'))).at(-1)).toEqual(['I8', true])
    expect(hits(resolve(FLEET, none, raid('I1', 'v')))).toEqual([['I1', false], ['H1', false], ['G1', false], ['F1', true]])
    expect(hits(resolve(FLEET, none, raid('I9', 'h')))).toEqual([['I9', true]])
    expect(hits(resolve(FLEET, none, raid('I9', 'v')))).toEqual([['I9', true]])
  })

  test('a raid passes over struck cells, a hit one too, without striking them again', () => {
    const o = resolve(FLEET, struckAt(cells('C9', 'C8', 'C5')), raid('C9', 'h'))
    expect(hits(o)).toEqual([['C7', false], ['C6', false], ['C4', true]])
  })

  test('a raid finding nothing: every cell it crossed a miss', () => {
    const o = resolve(FLEET, struckAt(cells('B4')), raid('B1', 'h'))
    expect(o.strikes.map((s) => s.cell)).toEqual(row('B', 1, 9).filter((c) => c !== at('B4')))
    expect(o.strikes.every((s) => !s.hit)).toBe(true)
  })

  test('a scan strikes nothing: found, or clear', () => {
    const found = resolve(FLEET, none, { weapon: 'scan', cell: at('B2') })
    expect(found.strikes).toEqual([])
    expect(found.scan).toEqual({ found: true, cells: patternOf({ weapon: 'scan', cell: at('B2') }) })
    expect(resolve(FLEET, none, { weapon: 'scan', cell: at('H2') }).scan?.found).toBe(false)
  })

  test('a scan counts only crafts\' cells not yet hit', () => {
    const scan: Attack = { weapon: 'scan', cell: at('H8') }
    expect(resolve(FLEET, none, scan).scan?.found).toBe(true)
    expect(resolve(FLEET, struckAt(cells('I8')), scan).scan?.found).toBe(true)
    expect(resolve(FLEET, struckAt(cells('I8', 'I9')), scan).scan?.found).toBe(false)
  })

  test('the last cell of a craft sinks it, with its cells; never twice', () => {
    const o = resolve(FLEET, struckAt(cells('I8')), { weapon: 'shot', cell: at('I9') })
    expect(o.sunk).toEqual([{ unit: 'tank', cells: cells('I8', 'I9') }])
    expect(resolve(FLEET, struckAt(cells('I8', 'I9')), { weapon: 'shot', cell: at('B1') }).sunk).toEqual([])
    expect(resolve(FLEET, struckAt(cells('E1', 'D1', 'F1')), raid('C1', 'h')).sunk).toEqual([{ unit: 'attackPlane', cells: cells('C1', 'D1', 'E1', 'F1') }])
  })

  test('one salvo sinks two crafts, in the order it hit them', () => {
    const layout: Layout = [
      { unit: 'battleship', cell: at('G1'), dir: 'h' },
      { unit: 'attackPlane', cell: at('I1'), dir: 'h' },
      { unit: 'spyPlane', cell: at('A6'), dir: 'h' },
      { unit: 'fighter', cell: at('C3'), dir: 'v' },
      { unit: 'tank', cell: at('A1'), dir: 'h' },
    ]
    const o = resolve(layout, struckAt(cells('A2', 'D3', 'E3')), { weapon: 'salvo', cell: at('B2') })
    expect(hits(o)).toEqual([['B2', false], ['A1', true], ['A3', false], ['C1', false], ['C3', true]])
    expect(o.sunk).toEqual([
      { unit: 'tank', cells: cells('A1', 'A2') },
      { unit: 'fighter', cells: cells('C3', 'D3', 'E3') },
    ])
  })

  test('never touches its input; the attack comes back clean', () => {
    const struck = struckAt(cells('C8'))
    const before = [...struck]
    const layout = structuredClone(FLEET)
    const o = resolve(layout, struck, { weapon: 'raid', cell: at('C9') })
    expect(struck).toEqual(before)
    expect(layout).toEqual(FLEET)
    expect(o.attack).toEqual({ weapon: 'raid', cell: at('C9'), dir: 'h' })
  })
})

describe('the fleet after attacks', () => {
  test('markStruck, afloatOf, fleetSunk', () => {
    const none = struckAt([])
    const o = resolve(FLEET, none, { weapon: 'blast', cell: at('H8') })
    const after = markStruck(none, o)
    expect(none.some(Boolean)).toBe(false)
    expect(after.filter(Boolean)).toHaveLength(4)
    expect(afloatOf(FLEET, after)).toEqual(['battleship', 'attackPlane', 'spyPlane', 'fighter'])
    expect(fleetSunk(FLEET, after)).toBe(false)
    const all = struckAt([...Array(81).keys()])
    expect(afloatOf(FLEET, all)).toEqual([])
    expect(fleetSunk(FLEET, all)).toBe(true)
  })
})

describe('checkAttack', () => {
  const refused = (raw: unknown, ctx = ctxOf()): string => {
    const r = checkAttack(raw, ctx)
    if (!('error' in r)) throw new Error(`allowed ${JSON.stringify(r)}`)
    return r.error
  }

  test('allowed attacks come back clean', () => {
    expect(checkAttack({ weapon: 'shot', cell: 4, dir: 'h', x: 1 }, ctxOf())).toEqual({ weapon: 'shot', cell: 4 })
    expect(checkAttack({ weapon: 'salvo', cell: at('E5'), dir: 'v' }, ctxOf())).toEqual({ weapon: 'salvo', cell: at('E5') })
    expect(checkAttack({ weapon: 'raid', cell: at('E9') }, ctxOf())).toEqual({ weapon: 'raid', cell: at('E9'), dir: 'h' })
    expect(checkAttack({ weapon: 'raid', cell: at('I9'), dir: 'v' }, ctxOf())).toEqual({ weapon: 'raid', cell: at('I9'), dir: 'v' })
    expect(checkAttack({ weapon: 'blast', cell: at('H8') }, ctxOf())).toEqual({ weapon: 'blast', cell: at('H8') })
    expect(checkAttack({ weapon: 'scan', cell: at('A1') }, ctxOf())).toEqual({ weapon: 'scan', cell: at('A1') })
  })

  test('not an attack', () => {
    for (const raw of [null, undefined, 'shot', 3, {}, { weapon: 'nuke', cell: 3 }, { cell: 3 }]) expect(refused(raw)).toBe(ERRORS.unavailable)
  })

  test('off the grid', () => {
    for (const cell of [-1, 81, 1.5, '3', null, undefined]) expect(refused({ weapon: 'shot', cell })).toBe(ERRORS.offGrid)
  })

  test('a cell struck before', () => {
    const ctx = ctxOf({ struck: struckAt(cells('E5')) })
    expect(refused({ weapon: 'shot', cell: at('E5') }, ctx)).toBe(ERRORS.struck)
    expect(refused({ weapon: 'salvo', cell: at('E5') }, ctx)).toBe(ERRORS.struck)
    expect(checkAttack({ weapon: 'salvo', cell: at('D4') }, ctx)).toEqual({ weapon: 'salvo', cell: at('D4') })
    expect(checkAttack({ weapon: 'scan', cell: at('E5') }, ctx)).toEqual({ weapon: 'scan', cell: at('E5') })
  })

  test('a blast or a raid that would strike nothing new', () => {
    const square = ctxOf({ struck: struckAt(cells('E5', 'E6', 'F5', 'F6')) })
    expect(refused({ weapon: 'blast', cell: at('E5') }, square)).toBe(ERRORS.struck)
    expect(checkAttack({ weapon: 'blast', cell: at('E4') }, square)).toEqual({ weapon: 'blast', cell: at('E4') })
    expect(refused({ weapon: 'raid', cell: at('B1'), dir: 'h' }, ctxOf({ struck: struckAt(row('B', 1, 9)) }))).toBe(ERRORS.struck)
  })

  test('classic allows only shots', () => {
    const classic = ctxOf({ mode: 'classic' })
    expect(checkAttack({ weapon: 'shot', cell: 0 }, classic)).toEqual({ weapon: 'shot', cell: 0 })
    for (const weapon of ['salvo', 'raid', 'blast', 'scan']) expect(refused({ weapon, cell: 0 }, classic)).toBe(ERRORS.unavailable)
  })

  test('one special a turn; shots go on', () => {
    const used = ctxOf({ specialUsed: true })
    for (const weapon of ['salvo', 'raid', 'blast', 'scan']) expect(refused({ weapon, cell: 0 }, used)).toBe(ERRORS.oneSpecial)
    expect(checkAttack({ weapon: 'shot', cell: 0 }, used)).toEqual({ weapon: 'shot', cell: 0 })
  })

  test('each special needs its craft afloat; the scan any craft', () => {
    expect(refused({ weapon: 'salvo', cell: 0 }, ctxOf({ afloat: ['attackPlane', 'tank'] }))).toBe(ERRORS.unavailable)
    expect(refused({ weapon: 'raid', cell: 0 }, ctxOf({ afloat: ['battleship', 'tank'] }))).toBe(ERRORS.unavailable)
    expect(refused({ weapon: 'blast', cell: 0 }, ctxOf({ afloat: ['battleship', 'attackPlane'] }))).toBe(ERRORS.unavailable)
    expect(refused({ weapon: 'scan', cell: 0 }, ctxOf({ afloat: [] }))).toBe(ERRORS.unavailable)
    expect(checkAttack({ weapon: 'scan', cell: 0 }, ctxOf({ afloat: ['fighter'] }))).toEqual({ weapon: 'scan', cell: 0 })
    expect(checkAttack({ weapon: 'blast', cell: 0 }, ctxOf({ afloat: ['tank'] }))).toEqual({ weapon: 'blast', cell: 0 })
  })

  test('each special needs uses left; the scan has no limit', () => {
    const spent = ctxOf({ uses: { salvo: 0, raid: 0, blast: 0 } })
    for (const weapon of ['salvo', 'raid', 'blast']) expect(refused({ weapon, cell: 0 }, spent)).toBe(ERRORS.noUses)
    expect(checkAttack({ weapon: 'scan', cell: 0 }, spent)).toEqual({ weapon: 'scan', cell: 0 })
    expect(checkAttack({ weapon: 'salvo', cell: 0 }, ctxOf({ uses: { salvo: 1, raid: 0, blast: 0 } }))).toEqual({ weapon: 'salvo', cell: 0 })
  })

  test('a raid starts on the edge, away from it', () => {
    expect(refused({ weapon: 'raid', cell: at('E5') })).toBe(ERRORS.raidEdge)
    expect(refused({ weapon: 'raid', cell: at('E5'), dir: 'h' })).toBe(ERRORS.raidEdge)
    expect(refused({ weapon: 'raid', cell: at('E1'), dir: 'v' })).toBe(ERRORS.raidEdge)
    expect(refused({ weapon: 'raid', cell: at('A5'), dir: 'h' })).toBe(ERRORS.raidEdge)
    expect(refused({ weapon: 'raid', cell: at('A1'), dir: 'd' })).toBe(ERRORS.raidEdge)
  })

  test('a blast needs its whole 2 × 2 on the grid', () => {
    for (const name of ['A9', 'E9', 'I1', 'I9']) expect(refused({ weapon: 'blast', cell: at(name) })).toBe(ERRORS.blastRoom)
    expect(checkAttack({ weapon: 'blast', cell: at('H8') }, ctxOf())).toEqual({ weapon: 'blast', cell: at('H8') })
  })

  test('never touches its context', () => {
    const ctx = ctxOf({ struck: struckAt(cells('A1')) })
    const copy = structuredClone(ctx)
    checkAttack({ weapon: 'salvo', cell: at('B2') }, ctx)
    expect(ctx).toEqual(copy)
  })
})

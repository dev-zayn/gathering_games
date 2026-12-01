// What an attacker knows of the other's grid, learnt outcome by outcome.

import { describe, expect, test } from 'bun:test'
import { CELLS, emptyKnowledge, isUnknown, learn, markStruck, resolve } from '../shared/fleet'
import type { Attack, Knowledge, Outcome } from '../shared/fleet'
import { FLEET, at, cells, struckAt } from './fleet-helpers'

/** Plays attacks on FLEET in order, learning each; the knowledge and the struck grid. */
function play(...attacks: Attack[]): { k: Knowledge; struck: boolean[]; last: Outcome | null } {
  let k = emptyKnowledge()
  let struck = struckAt([])
  let last: Outcome | null = null
  for (const a of attacks) {
    last = resolve(FLEET, struck, a)
    struck = markStruck(struck, last)
    k = learn(k, last)
  }
  return { k, struck, last }
}

const shot = (name: string): Attack => ({ weapon: 'shot', cell: at(name) })
const scan = (name: string): Attack => ({ weapon: 'scan', cell: at(name) })
const known = (k: Knowledge, ...names: string[]): string[] => names.map((n) => k.cells[at(n)] ?? '?')

describe('knowledge', () => {
  test('nothing known at first', () => {
    const k = emptyKnowledge()
    expect(k.cells).toHaveLength(CELLS)
    expect(k.cells.every((s) => s === 'unknown')).toBe(true)
    expect(k).toMatchObject({ found: [], sunk: [] })
    expect(emptyKnowledge()).not.toBe(k)
  })

  test('struck cells: a miss or a hit', () => {
    const { k } = play(shot('B1'), shot('A3'))
    expect(known(k, 'B1', 'A3', 'A4')).toEqual(['miss', 'hit', 'unknown'])
    expect(isUnknown(k, at('A4'))).toBe(true)
    expect(isUnknown(k, at('A3'))).toBe(false)
  })

  test('a salvo, a blast and a raid each tell every cell they struck', () => {
    const { k } = play({ weapon: 'salvo', cell: at('B2') }, { weapon: 'raid', cell: at('C9'), dir: 'h' }, { weapon: 'blast', cell: at('G7') })
    expect(known(k, 'B2', 'A1', 'A3', 'C1', 'C3')).toEqual(['miss', 'hit', 'hit', 'hit', 'hit'])
    expect(known(k, 'C9', 'C6', 'C5', 'C4')).toEqual(['miss', 'miss', 'hit', 'unknown'])
    expect(known(k, 'G7', 'G8', 'H7', 'H8')).toEqual(['miss', 'miss', 'miss', 'miss'])
  })

  test('a sunk craft: its cells sunk, the craft named once', () => {
    const { k } = play(shot('I8'), shot('I9'), shot('B1'))
    expect(known(k, 'I8', 'I9')).toEqual(['sunk', 'sunk'])
    expect(k.sunk).toEqual(['tank'])
    const again = learn(k, { attack: shot('I9'), strikes: [], sunk: [{ unit: 'tank', cells: cells('I8', 'I9') }] })
    expect(again.sunk).toEqual(['tank'])
  })

  test('a clear scan: its unknown cells are misses, a hit stays a hit', () => {
    const { k } = play(shot('H1'), scan('H2'))
    expect(k.cells.filter((s) => s === 'miss')).toHaveLength(9)
    expect(k.found).toEqual([])
    const near = play(shot('I8'), shot('H9'), scan('H8'))
    expect(near.last?.scan?.found).toBe(true)
    const all = play(shot('I8'), shot('I9'), scan('H8'))
    expect(all.last?.scan?.found).toBe(false)
    expect(known(all.k, 'I8', 'I9', 'H8', 'G7')).toEqual(['sunk', 'sunk', 'miss', 'miss'])
  })

  test('a found scan keeps its unknown cells as an area', () => {
    const { k } = play(shot('A1'), shot('B2'), scan('B2'))
    expect(k.found).toEqual([cells('A2', 'A3', 'B1', 'B3', 'C1', 'C2', 'C3')])
    expect(k.cells.filter((s) => s !== 'unknown')).toHaveLength(2)
  })

  test('an area loses its cells that turn out empty, and goes once one is hit', () => {
    const { k } = play(scan('H2'), scan('H5'))
    expect(k.found).toEqual([cells('G4', 'G5', 'G6', 'H4', 'H5', 'H6', 'I4', 'I5', 'I6')])
    const shrunk = play(scan('H5'), shot('G4'), scan('H3'))
    expect(shrunk.k.found).toEqual([cells('G5', 'G6', 'H5', 'H6', 'I5', 'I6')])
    const hit = play(scan('H5'), shot('G5'))
    expect(hit.k.found).toEqual([])
  })

  test('an area goes once all its cells are struck', () => {
    const area = cells('G4', 'G5', 'G6', 'H4', 'H5', 'H6', 'I4', 'I5', 'I6')
    let k = learn(emptyKnowledge(), { attack: scan('H5'), strikes: [], sunk: [], scan: { found: true, cells: area } })
    k = learn(k, { attack: scan('H5'), strikes: area.map((cell) => ({ cell, hit: false })), sunk: [] })
    expect(k.found).toEqual([])
  })

  test('two areas stand apart', () => {
    const { k } = play(scan('B2'), scan('H8'))
    expect(k.found).toHaveLength(2)
  })

  test('never touches what it knew', () => {
    const { k } = play(scan('B2'), shot('E5'))
    const copy = structuredClone(k)
    learn(k, resolve(FLEET, struckAt(cells('E5')), shot('A1')))
    learn(k, resolve(FLEET, struckAt(cells('E5')), scan('H2')))
    expect(k).toEqual(copy)
  })
})

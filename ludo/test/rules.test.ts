import { describe, expect, test } from 'bun:test'
import { DEFAULT_RULES, distinctMoves, earnsRoll, legalMoves, moveOf, applyMove, progressOf, allHome, blocksOf, type Board, type Progress } from '../shared/ludo'

const rules = DEFAULT_RULES
const blocks = { ...DEFAULT_RULES, blocks: true }

/** Red (seat 0) and yellow (seat 1) on opposite corners, unless said otherwise. */
const board = (red: Progress[], yellow: Progress[], colours: Board['colours'] = [0, 2]): Board => ({
  colours,
  pawns: [red, yellow],
  playing: [true, true],
})

describe('a roll', () => {
  test('only a six brings a pawn out, onto its start square', () => {
    const b = board([-1, -1, -1, -1], [-1, -1, -1, -1])
    for (let die = 1; die <= 5; die++) expect(legalMoves(b, 0, die, rules)).toEqual([])
    const six = legalMoves(b, 0, 6, rules)
    expect(six).toHaveLength(4)
    expect(six[0]).toEqual({ pawn: 0, from: -1, to: 0, captured: [] })
    // All four in the yard are one choice.
    expect(distinctMoves(six)).toHaveLength(1)
  })

  test('a pawn moves on by the roll; home only by the exact roll', () => {
    const b = board([10, 53, 55, 56], [-1, -1, -1, -1])
    expect(moveOf(b, 0, 0, 4, rules)?.to).toBe(14)
    expect(moveOf(b, 0, 1, 3, rules)?.to).toBe(56)
    expect(moveOf(b, 0, 1, 4, rules)).toBe(null)
    expect(moveOf(b, 0, 2, 1, rules)?.to).toBe(56)
    expect(moveOf(b, 0, 2, 2, rules)).toBe(null)
    expect(moveOf(b, 0, 3, 1, rules)).toBe(null)
  })

  test('a six, a capture and a pawn home earn another roll; the house rules can turn the last two off', () => {
    const plain = { pawn: 0, from: 3, to: 5, captured: [] }
    const capture = { ...plain, captured: [{ seat: 1, pawn: 0, from: 31 }] }
    const home = { pawn: 0, from: 52, to: 56, captured: [] }
    expect(earnsRoll(6, plain, rules)).toBe(true)
    expect(earnsRoll(2, plain, rules)).toBe(false)
    expect(earnsRoll(2, capture, rules)).toBe(true)
    expect(earnsRoll(4, home, rules)).toBe(true)
    expect(earnsRoll(2, capture, { ...rules, captureBonus: false })).toBe(false)
    expect(earnsRoll(4, home, { ...rules, homeBonus: false })).toBe(false)
  })
})

describe('capturing', () => {
  test('landing on another colour sends it home; red at 31 is yellow at 5', () => {
    // Red's progress 31 is track square 31; yellow's 5 is square 26 + 5 = 31.
    const b = board([28, -1, -1, -1], [5, -1, -1, -1])
    const m = moveOf(b, 0, 0, 3, rules)
    expect(m?.captured).toEqual([{ seat: 1, pawn: 0, from: 5 }])
    if (!m) throw new Error('no move')
    expect(applyMove(b, 0, m)).toEqual([[31, -1, -1, -1], [-1, -1, -1, -1]])
  })

  test('nobody is captured on a safe square: a start or a star', () => {
    // Yellow's start is square 26 (red's 26); red's star 8 is yellow's 34.
    const onStart = board([23, -1, -1, -1], [0, -1, -1, -1])
    expect(moveOf(onStart, 0, 0, 3, rules)?.captured).toEqual([])
    const onStar = board([5, -1, -1, -1], [34, -1, -1, -1])
    expect(moveOf(onStar, 0, 0, 3, rules)?.captured).toEqual([])
  })

  test('a stack of another colour is captured whole without blocks', () => {
    const b = board([28, -1, -1, -1], [5, 5, -1, -1])
    expect(moveOf(b, 0, 0, 3, rules)?.captured).toHaveLength(2)
  })

  test('a colour shares any square with itself', () => {
    const b = board([28, 31, -1, -1], [-1, -1, -1, -1])
    expect(moveOf(b, 0, 0, 3, rules)).toEqual({ pawn: 0, from: 28, to: 31, captured: [] })
  })

  test('the home column is a colour\'s own: no capture there', () => {
    // Red at 51+ and yellow anywhere never meet.
    const b = board([50, -1, -1, -1], [24, -1, -1, -1])
    expect(moveOf(b, 0, 0, 2, rules)?.captured).toEqual([])
  })
})

describe('blocks (house rule)', () => {
  test('two of a colour block: no other colour lands on it or passes it', () => {
    const b = board([28, -1, -1, -1], [5, 5, -1, -1])
    expect(blocksOf(b).get(31)).toBe(1)
    expect(moveOf(b, 0, 0, 3, blocks)).toBe(null)
    expect(moveOf(b, 0, 0, 5, blocks)).toBe(null)
    expect(moveOf(b, 0, 0, 2, blocks)?.to).toBe(30)
    // Without the rule, nothing is blocked.
    expect(moveOf(b, 0, 0, 5, rules)?.to).toBe(33)
  })

  test('a colour passes its own block', () => {
    const b = board([28, 31, 31, -1], [-1, -1, -1, -1])
    expect(moveOf(b, 0, 0, 5, blocks)?.to).toBe(33)
  })

  test('a block on a start square keeps that colour in its yard', () => {
    // Yellow's start, square 26, is red's 26.
    const b = board([26, 26, -1, -1], [-1, -1, -1, -1])
    expect(legalMoves(b, 1, 6, blocks)).toEqual([])
    expect(legalMoves(b, 1, 6, rules)).toHaveLength(4)
  })
})

describe('the race', () => {
  test('progress counts the yard as nothing and home as 57', () => {
    expect(progressOf([-1, -1, -1, -1])).toBe(0)
    expect(progressOf([56, 56, 56, 56])).toBe(228)
    expect(allHome([56, 56, 56, 56])).toBe(true)
    expect(allHome([56, 56, 56, 55])).toBe(false)
  })

  test('a seat that has left captures nobody and is captured by nobody', () => {
    const b: Board = { colours: [0, 2], pawns: [[28, -1, -1, -1], [5, -1, -1, -1]], playing: [true, false] }
    expect(moveOf(b, 0, 0, 3, rules)?.captured).toEqual([])
    expect(legalMoves(b, 1, 6, rules)).toEqual([])
  })
})

import { describe, expect, test } from 'bun:test'
import { COLOURS, HOME, LAST_TRACK, SAFE, SIZE, START, TRACK, TRACK_SQUARES, columnOf, squareOf, trackOf, turn, turnsFor, yardBox } from '../shared/ludo'

const key = (s: { r: number; c: number }) => `${String(s.r)},${String(s.c)}`
const inArm = (s: { r: number; c: number }) => (s.r >= 6 && s.r <= 8) || (s.c >= 6 && s.c <= 8)

describe('the board', () => {
  test('the track is 52 squares of the cross, each one step from the next (across the four inner corners diagonally), round and back', () => {
    expect(TRACK_SQUARES).toHaveLength(TRACK)
    expect(new Set(TRACK_SQUARES.map(key)).size).toBe(TRACK)
    let diagonals = 0
    TRACK_SQUARES.forEach((s, i) => {
      const n = TRACK_SQUARES[(i + 1) % TRACK]
      if (!n) throw new Error('no next square')
      const [dr, dc] = [Math.abs(s.r - n.r), Math.abs(s.c - n.c)]
      if (dr === 1 && dc === 1) diagonals += 1
      else expect(dr + dc).toBe(1)
      expect(inArm(s)).toBe(true)
      expect(s.r >= 0 && s.r < SIZE && s.c >= 0 && s.c < SIZE).toBe(true)
    })
    expect(diagonals).toBe(4)
  })

  test('each start square is out of its yard, and the home column follows the last track square', () => {
    for (const c of COLOURS) {
      const start = TRACK_SQUARES[START[c]]
      const yard = yardBox(c)
      if (!start) throw new Error('no start')
      // The start square touches its yard's 6 × 6 along one side.
      const dr = start.r < yard.r ? yard.r - start.r : start.r - (yard.r + 5)
      const dc = start.c < yard.c ? yard.c - start.c : start.c - (yard.c + 5)
      expect(Math.max(dr, 0) + Math.max(dc, 0)).toBe(1)
      const last = squareOf(c, LAST_TRACK, 0)
      const first = columnOf(c)[0]
      if (!first) throw new Error('no column')
      expect(Math.abs(last.r - first.r) + Math.abs(last.c - first.c)).toBe(1)
      // The column runs into the centre.
      const col = columnOf(c)
      expect(col).toHaveLength(5)
      for (const s of col) expect(s.r === 7 || s.c === 7).toBe(true)
    }
  })

  test('the colours enter their columns from their own arms, every 13 squares', () => {
    expect(trackOf(0, LAST_TRACK)).toBe(50)
    expect(trackOf(1, 0)).toBe(13)
    expect(trackOf(3, LAST_TRACK)).toBe((39 + 50) % TRACK)
    expect(trackOf(2, 51)).toBe(null)
    expect(trackOf(2, -1)).toBe(null)
    expect(squareOf(0, HOME, 0)).toEqual({ r: 7, c: 6 })
  })

  test('eight safe squares: the starts and a star eight on from each', () => {
    expect(SAFE.size).toBe(8)
    for (const c of COLOURS) {
      expect(SAFE.has(START[c])).toBe(true)
      expect(SAFE.has((START[c] + 8) % TRACK)).toBe(true)
    }
  })

  test('turning the board puts each colour at the bottom left, and four turns are none', () => {
    for (const c of COLOURS) {
      const box = turn(yardBox(c), turnsFor(c), 6)
      expect(box).toEqual({ r: 9, c: 0 })
    }
    for (const s of TRACK_SQUARES) expect(turn(s, 4)).toEqual(s)
    expect(turn({ r: 0, c: 14 }, 1)).toEqual({ r: 0, c: 0 })
  })
})

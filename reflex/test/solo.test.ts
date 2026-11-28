import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'bun:test'
import { MIN_MS } from '@engine/games/reflex'
import type { ScoreBoard, ScoresApi } from '@/lib/gathering/bridge'
import { BOARD_LINES, REACTION, fitsBoard, friendRows, sendToBoard } from '@/lib/scores'
import { LIGHTS, average, isOver, lightOf, newRun, scoreRun, tapLight, type SoloRun } from '@/lib/solo-run'

// The run alone: its lights, false starts and score as pure steps, and the
// score's way onto گعدة's board over a fake `scores` bridge.

/** The run after these taps, in order (`null`: a finger down before the light). */
function play(taps: (number | null)[]): SoloRun {
  return taps.reduce<SoloRun>((run, ms) => tapLight(run, ms).run, newRun())
}

describe('a run alone', () => {
  test('a time counts and the next light comes', () => {
    const { run, tap } = tapLight(newRun(), 231)
    expect(tap).toEqual({ kind: 'time', ms: 231 })
    expect(run.times).toEqual([231])
    expect(lightOf(run)).toBe(2)
  })

  test('a finger down before the light is a false start, and that light is played again', () => {
    const first = tapLight(newRun(), 240).run
    const { run, tap } = tapLight(first, null)
    expect(tap).toEqual({ kind: 'foul' })
    expect(run.times).toEqual([240])
    expect(run.fouls).toBe(1)
    expect(lightOf(run)).toBe(2)
  })

  test('quicker than a human is a false start too; MIN_MS itself counts', () => {
    expect(tapLight(newRun(), MIN_MS - 1).tap.kind).toBe('foul')
    expect(tapLight(newRun(), 0).tap.kind).toBe('foul')
    expect(tapLight(newRun(), MIN_MS).tap).toEqual({ kind: 'time', ms: MIN_MS })
  })

  test('five counted lights end it, however many false starts came between', () => {
    const run = play([null, 250, 260, null, null, 270, 280, 290])
    expect(run.times).toEqual([250, 260, 270, 280, 290])
    expect(run.fouls).toBe(3)
    expect(isOver(run)).toBe(true)
    expect(isOver(play([250, 260, 270, 280]))).toBe(false)
    expect(lightOf(run)).toBe(LIGHTS)
  })

  test('a tap after the fifth adds nothing', () => {
    expect(tapLight(play([250, 260, 270, 280, 290]), 200).run.times).toHaveLength(LIGHTS)
  })
})

describe('the score', () => {
  test('the average of the five, in whole milliseconds', () => {
    expect(average([200, 210, 220, 230, 240])).toBe(220)
    // 1003 / 5 = 200.6
    expect(average([200, 200, 200, 200, 203])).toBe(201)
    // 1002 / 5 = 200.4
    expect(average([200, 200, 200, 200, 202])).toBe(200)
    expect(average([])).toBe(0)
  })

  test('the fastest of the five beside the average', () => {
    const score = scoreRun([312, 198, 254, 240, 266], undefined)
    expect(score.average).toBe(254)
    expect(score.best).toBe(198)
  })

  test('the record: the first run is one, then only a lower average', () => {
    expect(scoreRun([250, 250, 250, 250, 250], undefined)).toMatchObject({ record: true, previous: undefined })
    expect(scoreRun([240, 240, 240, 240, 240], 250).record).toBe(true)
    expect(scoreRun([250, 250, 250, 250, 250], 250).record).toBe(false)
    expect(scoreRun([260, 260, 260, 260, 260], 250)).toMatchObject({ record: false, previous: 250 })
  })
})

describe('the board', () => {
  test('the manifest declares the board with the bounds the page keeps to', () => {
    const manifest = JSON.parse(readFileSync(new URL('../public/.well-known/gathering-game.json', import.meta.url), 'utf8')) as {
      scores?: { boards: { id: string; order: string; min?: number; max?: number }[] }
    }
    expect(manifest.scores?.boards).toEqual([{ id: REACTION.board, order: 'low', min: REACTION.min, max: REACTION.max }])
    // Every counted time is at least MIN_MS, so every average fits under min.
    expect(REACTION.min).toBeLessThanOrEqual(MIN_MS)
  })

  test('only a whole number within the bounds is sent', () => {
    expect(fitsBoard(REACTION.min)).toBe(true)
    expect(fitsBoard(REACTION.max)).toBe(true)
    expect(fitsBoard(REACTION.min - 1)).toBe(false)
    expect(fitsBoard(REACTION.max + 1)).toBe(false)
    expect(fitsBoard(250.5)).toBe(false)
  })

  const entry = (id: string, rank: number, best: number, you = false) => ({
    id,
    nickname: id,
    avatarUrl: null,
    rank,
    best,
    plays: 1,
    you,
  })
  const board = (entries: ScoreBoard['entries']): ScoreBoard => ({ board: REACTION.board, order: 'low', entries })

  test('nobody but the player: nothing to show', () => {
    expect(friendRows(board([]))).toBeNull()
    expect(friendRows(board([entry('me', 1, 240, true)]))).toBeNull()
  })

  test('best first, the top lines and the player after them when lower', () => {
    const many = [entry('me', 7, 330.4, true), ...Array.from({ length: 6 }, (_, i) => entry(`f${String(i)}`, i + 1, 200 + i * 10))]
    const rows = friendRows(board(many))
    expect(rows?.map((r) => r.id)).toEqual(['f0', 'f1', 'f2', 'f3', 'f4', 'me'])
    expect(rows).toHaveLength(BOARD_LINES + 1)
    expect(rows?.at(-1)).toEqual({ id: 'me', nickname: 'me', rank: 7, best: 330, you: true })
    expect(friendRows(board([entry('f', 2, 250), entry('me', 1, 230, true)]))?.map((r) => r.id)).toEqual(['me', 'f'])
  })

  /** A fake `gathering.scores`, noting what the page sent. */
  function fakeScores(opts: { submit?: 'reject'; board?: 'reject' } = {}) {
    const sent: { board: string; score: number }[] = []
    const api: ScoresApi = {
      submit: (s) => {
        sent.push(s)
        if (opts.submit) return Promise.reject(new Error('too_many_requests'))
        return Promise.resolve({ ...s, best: s.score, newBest: true, plays: 1 })
      },
      board: () => {
        if (opts.board) return Promise.reject(new Error('failed'))
        return Promise.resolve(board([entry('me', 1, 230, true), entry('f', 2, 250)]))
      },
    }
    return { api, sent }
  }

  test('the average goes to board reaction, then the friends come back', async () => {
    const { api, sent } = fakeScores()
    const rows = await sendToBoard(231, api)
    expect(sent).toEqual([{ board: 'reaction', score: 231 }])
    expect(rows?.map((r) => r.id)).toEqual(['me', 'f'])
  })

  test('a refused score still reads the board; an unread board is nothing; neither throws', async () => {
    expect(await sendToBoard(231, fakeScores({ submit: 'reject' }).api)).toHaveLength(2)
    expect(await sendToBoard(231, fakeScores({ board: 'reject' }).api)).toBeNull()
  })

  test('out of bounds is never sent, and no app is no board', async () => {
    const { api, sent } = fakeScores()
    expect(await sendToBoard(REACTION.max + 1, api)).toHaveLength(2)
    expect(sent).toEqual([])
    expect(await sendToBoard(231, undefined)).toBeNull()
  })
})

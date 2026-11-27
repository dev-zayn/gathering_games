import { describe, expect, test } from 'bun:test'
import { isRefusal } from '@engine/engine'
import { salfa, type State } from '@engine/games/salfa'
import { ANSWERS, QUESTIONS } from '@shared/data/prompts'
import { setRandomSource } from '@shared/random'
import { act, later, start, tick, reseat, viewOf, ctxOf, type Room } from './helpers'

// Random humans at random tables press random keys that `can` offers (and some
// it doesn't), phones drop and come back, clocks run out. Every step replays its
// events over every phone's screen (the helpers), and the table's invariants
// hold all the way to the end.

/** A seeded generator, so a failing game can be played again. */
function rng(seed: number): () => number {
  let x = seed >>> 0 || 1
  return () => {
    x ^= x << 13
    x ^= x >>> 17
    x ^= x << 5
    return (x >>> 0) / 0x1_0000_0000
  }
}

function invariants(s: State, room: Room): void {
  if (s.phase === 'over') return
  expect(s.ids).toContain(s.outsider)
  expect(new Set(s.ids).size).toBe(s.ids.length)
  expect(s.ids.length).toBeGreaterThanOrEqual(3)
  for (const id of room.connected) {
    const v = viewOf(s, id, room)
    const size = new TextEncoder().encode(JSON.stringify(v)).length
    expect(size).toBeLessThan(13_000)
    if (id === s.outsider) {
      expect(v.card).toEqual({ outside: true })
      if (!s.guess) expect(v.word).toBe(null)
    }
    if (s.phase === 'ask') expect(v.turn).not.toBe(null)
    if (v.can.vote) expect(v.can.voteFor).not.toContain(id)
  }
}

function play(seed: number): { hands: number; steps: number } {
  const r = rng(seed)
  setRandomSource((n) => Math.floor(r() * n))
  const pick = <T,>(list: readonly T[]): T => list[Math.floor(r() * list.length)] as T
  const all = 'abcdefghijkl'.split('').slice(0, 3 + Math.floor(r() * 7))
  const room: Room = { ids: [...all], connected: [...all] }
  let s = start(all, { mode: r() < 0.5 ? 'type' : 'talk', rings: r() < 0.5 ? 1 : 2, hands: pick([0, 1, 3] as const) })
  let steps = 0
  let before = -1
  try {
    while (s.phase !== 'over' && steps < 3000) {
      steps++
      const lastScores = { ...s.scores }
      const roll = r()
      if (roll < 0.04 && room.connected.length > 3) {
        // A phone drops (never the host's: the round would end).
        const id = pick(room.connected.filter((x) => x !== 'a'))
        room.connected = room.connected.filter((x) => x !== id)
        s = reseat(s, room)
      } else if (roll < 0.08 && room.connected.length < room.ids.length) {
        const id = pick(room.ids.filter((x) => !room.connected.includes(x)))
        room.connected.push(id)
        s = reseat(s, room)
      } else if (roll < 0.2) {
        const at = salfa.wakeAt?.(s)
        if (at != null) s = tick(s, room, at)
      } else {
        const me = pick(room.connected)
        const v = viewOf(s, me, room)
        const keys: Record<string, unknown>[] = []
        if (v.can.see) keys.push({ type: 'seen' })
        if (v.can.asked) keys.push({ type: 'asked' })
        if (v.can.question) keys.push({ type: 'question', text: r() < 0.15 ? `${s.secret.word}؟` : pick(QUESTIONS) })
        if (v.can.answer) keys.push({ type: 'answer', text: r() < 0.15 ? s.secret.word : pick(ANSWERS) })
        if (v.can.skip && r() < 0.1) keys.push({ type: 'skip' })
        if (v.can.callVote && r() < 0.2) keys.push({ type: 'callVote' })
        if (v.can.vote) keys.push({ type: 'vote', target: pick(v.can.voteFor) })
        if (v.can.guess) keys.push({ type: 'guess', word: pick(v.choices) })
        if (v.can.next && r() < 0.5) keys.push({ type: 'next' })
        // Now and then a key it doesn't offer: refused, and nothing changes.
        if (r() < 0.05) keys.push(pick([{ type: 'guess', word: 'لا' }, { type: 'vote', target: me }, { type: 'next' }, { type: 'nonsense' }]))
        const key = keys.length > 0 ? pick(keys) : null
        if (key) {
          const tried = salfa.act(s, ctxOf(room.ids, later(s), room.connected), me, key)
          if (!isRefusal(tried)) s = act(s, me, key, room)
        }
      }
      invariants(s, room)
      for (const [id, n] of Object.entries(lastScores)) expect(s.scores[id] ?? 0).toBeGreaterThanOrEqual(n)
      if (s.hand !== before) before = s.hand
    }
  } finally {
    setRandomSource(null)
  }
  expect(s.phase).toBe('over')
  return { hands: s.hand, steps }
}

describe('random tables', () => {
  test('two hundred games play out to the end, every screen right at every step', () => {
    let hands = 0
    for (let seed = 1; seed <= 200; seed++) hands += play(seed).hands
    expect(hands).toBeGreaterThan(200)
  }, 120_000)
})

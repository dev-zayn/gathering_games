import { describe, expect, test } from 'bun:test'
import { coup } from '@engine/games/coup'
import type { State } from '@engine/games/coup/rules'
import { ACTIONS, MUST_COUP, actionsIn } from '@shared/data/court'
import type { CoupOptions } from '@shared/protocol'
import { act, ctxOf, tick, sound, viewOf } from './helpers'

// Whole rounds played out by bots that bluff, challenge and block at
// random, with the clock running out now and then: after every step every
// card of the box is in exactly one place and nobody owes coins.

const IDS = ['a', 'b', 'c', 'd', 'e', 'f']

const chance = (p: number) => Math.random() < p
const any = <T,>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)] as T

/** One bot's move, by what its own view says it may do. */
function step(s: State, now: number): State {
  // Now and then nobody answers in time.
  if (chance(0.04) && s.phase !== 'over') return tick(s, s.until + 1)
  const actor = s.ids[s.turn] ?? ''
  switch (s.phase) {
    case 'turn': {
      const v = viewOf(s, actor, now)
      const me = v.seats.find((x) => x.you)
      const rivals = v.seats.filter((x) => !x.out && !x.you)
      const options = actionsIn(s.options.fifth).filter((a) => {
        if (v.mustCoup) return a === 'coup'
        if (ACTIONS[a].cost > (me?.coins ?? 0)) return false
        if (a === 'steal') return rivals.some((r) => r.coins > 0)
        return true
      })
      const action = any(options)
      const pool = action === 'steal' ? rivals.filter((r) => r.coins > 0) : rivals
      const target = ACTIONS[action].targeted ? any(pool).id : undefined
      return act(s, actor, { type: 'declare', action, target }, now)
    }
    case 'respond':
    case 'blocked': {
      const who = s.ids.find((id) => viewOf(s, id, now).canPass) ?? ''
      const v = viewOf(s, who, now)
      if (v.canChallenge && chance(0.25)) return act(s, who, { type: 'challenge' }, now)
      if (v.canBlock.length > 0 && chance(0.4)) return act(s, who, { type: 'block', role: any(v.canBlock) }, now)
      return act(s, who, { type: 'pass' }, now)
    }
    case 'lose': {
      const who = s.losses[0]?.who ?? ''
      return act(s, who, { type: 'lose', card: any(s.hands[who] ?? []) }, now)
    }
    case 'exchange': {
      const v = viewOf(s, actor, now)
      const pool = [...(v.exchange?.cards ?? [])].sort(() => Math.random() - 0.5)
      return act(s, actor, { type: 'keep', cards: pool.slice(0, v.exchange?.keep ?? 0).map((c) => c.id) }, now)
    }
    case 'examine': {
      const ex = s.examine
      if (ex?.shown === null) return act(s, ex.of, { type: 'show', card: any(s.hands[ex.of] ?? []) }, now)
      return act(s, actor, { type: 'decide', force: chance(0.5) }, now)
    }
    case 'between':
      return act(s, s.ids[0] ?? '', { type: 'next' }, now)
    case 'over':
      return s
  }
}

function playOut(n: number, options: CoupOptions): State {
  const ids = IDS.slice(0, n)
  let s = coup.start(ctxOf(ids), options)
  let now = 0
  for (let i = 0; i < 5000 && s.phase !== 'over'; i++) {
    now += 100
    s = step(s, now)
    const broken = sound(s)
    if (broken) throw new Error(`${broken} after step ${String(i)} in phase ${s.phase}`)
    if (s.phase === 'turn') {
      const actor = s.ids[s.turn] ?? ''
      if ((s.hands[actor]?.length ?? 0) === 0) throw new Error(`${actor} moves while out`)
    }
  }
  return s
}

describe('bots', () => {
  for (const fifth of ['ambassador', 'inquisitor'] as const) {
    test(`300 rounds of 2–6 players with the ${fifth}, every card accounted for`, () => {
      for (let round = 0; round < 300; round++) {
        const n = 2 + (round % 5)
        const wins = (1 + (round % 3)) as 1 | 2 | 3
        const s = playOut(n, { wins, fifth })
        expect(s.phase).toBe('over')
        expect(s.champion).not.toBeNull()
        expect(s.wins[s.champion ?? '']).toBe(wins)
        expect(s.ids.filter((id) => (s.hands[id]?.length ?? 0) > 0)).toEqual([s.champion ?? ''])
        // The champion ranks first.
        const ranked = [...coup.scores(s)].sort((x, y) => y.score - x.score)
        expect(ranked[0]?.player).toBe(s.champion ?? '')
        for (const id of s.ids) expect(s.coins[id] ?? 0).toBeLessThan(MUST_COUP + 20)
      }
    })
  }
})

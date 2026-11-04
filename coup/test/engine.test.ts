import { describe, expect, test } from 'bun:test'
import { coup } from '@engine/games/coup'
import { isRefusal } from '@engine/engine'
import { AWAY_MS, RESPOND_MS, TURN_MS } from '@engine/games/coup/rules'
import { act, ctxOf, tick, refusal, rolesIn, sound, table, viewOf } from './helpers'

// The box's rules, one at a time, on hands dealt by hand.

const INQ = { wins: 1, fifth: 'inquisitor' } as const

describe('the deal', () => {
  test('two cards and two coins each; of two players, the first has one', () => {
    for (const n of [2, 3, 6]) {
      const ids = ['a', 'b', 'c', 'd', 'e', 'f'].slice(0, n)
      const s = coup.start(ctxOf(ids), { wins: 1, fifth: 'ambassador' })
      expect(sound(s)).toBeNull()
      expect(s.court).toHaveLength(15 - 2 * n)
      const first = s.ids[s.turn] ?? ''
      for (const id of ids) expect(s.coins[id]).toBe(n === 2 && id === first ? 1 : 2)
      expect(s.phase).toBe('turn')
    }
  })

  test('the court holds the Ambassador or the Inquisitor, never both', () => {
    const s = coup.start(ctxOf(['a', 'b', 'c']), INQ)
    const roles = new Set([...Object.values(s.hands).flat(), ...s.court].map((c) => Math.floor(c / 3)))
    expect(roles.has(3)).toBe(false)
    expect(roles.has(4)).toBe(true)
  })

  test('the view never shows another hand', () => {
    const s = table({ a: ['duke', 'captain'], b: ['contessa', 'assassin'] })
    const v = viewOf(s, 'b')
    expect(v.hand.map((c) => c.role)).toEqual(['contessa', 'assassin'])
    expect(JSON.stringify(v)).not.toContain('"captain"')
    expect(v.seats.find((x) => x.id === 'a')?.hidden).toBe(2)
  })
})

describe('general actions', () => {
  test('income: one coin, nobody may answer it', () => {
    const s = act(table({ a: ['duke', 'duke'], b: ['captain', 'captain'] }), 'a', { type: 'declare', action: 'income' })
    expect(s.coins.a).toBe(3)
    expect(s.phase).toBe('turn')
    expect(s.ids[s.turn]).toBe('b')
  })

  test('foreign aid: two coins once everyone lets it go', () => {
    let s = table({ a: ['captain', 'captain'], b: ['assassin', 'assassin'], c: ['contessa', 'contessa'] })
    s = act(s, 'a', { type: 'declare', action: 'aid' })
    expect(s.phase).toBe('respond')
    expect(viewOf(s, 'b').canBlock).toEqual(['duke'])
    expect(viewOf(s, 'b').canChallenge).toBe(false)
    s = act(s, 'b', { type: 'pass' })
    expect(s.phase).toBe('respond')
    s = act(s, 'c', { type: 'pass' })
    expect(s.coins.a).toBe(4)
    expect(s.ids[s.turn]).toBe('b')
  })

  test('a coup costs seven and cannot be stopped; ten coins must coup', () => {
    let s = table({ a: ['duke', 'duke'], b: ['contessa', 'captain'] }, { coins: { a: 10 } })
    expect(refusal(s, 'a', { type: 'declare', action: 'income' })).toContain('انقلاب')
    expect(viewOf(s, 'a').mustCoup).toBe(true)
    s = act(s, 'a', { type: 'declare', action: 'coup', target: 'b' })
    expect(s.coins.a).toBe(3)
    expect(s.phase).toBe('lose')
    expect(viewOf(s, 'b').losing).toEqual({ who: 'b', why: 'coup' })
    s = act(s, 'b', { type: 'lose', card: s.hands.b?.[1] })
    expect(rolesIn(s, 'b')).toEqual(['contessa'])
    expect(s.phase).toBe('turn')
  })

  test('a coup needs seven coins and a target still in', () => {
    const s = table({ a: ['duke', 'duke'], b: ['contessa'], c: ['captain', 'captain'] }, { coins: { a: 6 }, lost: { b: ['assassin'] } })
    expect(refusal(s, 'a', { type: 'declare', action: 'coup', target: 'c' })).toContain('7')
    s.coins.a = 7
    s.hands.b = []
    expect(refusal(s, 'a', { type: 'declare', action: 'coup', target: 'b' })).toBeTruthy()
    expect(refusal(s, 'a', { type: 'declare', action: 'coup', target: 'a' })).toBeTruthy()
  })
})

describe('challenges', () => {
  test('a true claim: the challenger loses a card, the card shown is swapped, the action lands', () => {
    let s = table({ a: ['duke', 'captain'], b: ['contessa', 'assassin'] })
    s = act(s, 'a', { type: 'declare', action: 'tax' })
    s = act(s, 'b', { type: 'challenge' })
    expect(s.phase).toBe('lose')
    expect(s.losses[0]?.who).toBe('b')
    expect(sound(s)).toBeNull()
    s = act(s, 'b', { type: 'lose', card: s.hands.b?.[0] })
    expect(s.coins.a).toBe(5)
    expect(s.lost.b).toHaveLength(1)
    expect(s.log.some((e) => e.k === 'challenge' && e.truthful)).toBe(true)
    expect(sound(s)).toBeNull()
  })

  test('a lie caught: the liar loses a card and the action fails', () => {
    let s = table({ a: ['captain', 'contessa'], b: ['duke', 'assassin'] })
    s = act(s, 'a', { type: 'declare', action: 'tax' })
    s = act(s, 'b', { type: 'challenge' })
    expect(s.losses[0]?.who).toBe('a')
    s = act(s, 'a', { type: 'lose', card: s.hands.a?.[0] })
    expect(s.coins.a).toBe(2)
    expect(s.ids[s.turn]).toBe('b')
  })

  test("an assassination caught as a lie gives its three coins back", () => {
    let s = table({ a: ['captain', 'contessa'], b: ['duke', 'assassin'] }, { coins: { a: 3 } })
    s = act(s, 'a', { type: 'declare', action: 'assassinate', target: 'b' })
    expect(s.coins.a).toBe(0)
    s = act(s, 'b', { type: 'challenge' })
    expect(s.coins.a).toBe(3)
  })

  test('a claim answered once cannot be challenged again', () => {
    let s = table({ a: ['captain', 'duke'], b: ['contessa', 'assassin'], c: ['duke', 'ambassador'] })
    s = act(s, 'a', { type: 'declare', action: 'steal', target: 'b' })
    s = act(s, 'c', { type: 'challenge' })
    s = act(s, 'c', { type: 'lose', card: s.hands.c?.[0] })
    // The target may still block; nobody may challenge the steal again.
    expect(s.phase).toBe('respond')
    expect(viewOf(s, 'b').canChallenge).toBe(false)
    expect(viewOf(s, 'b').canBlock).toEqual(['captain', 'ambassador'])
    s = act(s, 'b', { type: 'pass' })
    expect(s.coins.a).toBe(4)
    expect(s.coins.b).toBe(0)
  })
})

describe('blocks', () => {
  test('the Duke blocks foreign aid; unchallenged, the aid is stopped', () => {
    let s = table({ a: ['captain', 'captain'], b: ['assassin', 'assassin'], c: ['contessa', 'contessa'] })
    s = act(s, 'a', { type: 'declare', action: 'aid' })
    s = act(s, 'c', { type: 'block', role: 'duke' })
    expect(s.phase).toBe('blocked')
    expect(viewOf(s, 'a').canChallenge).toBe(true)
    expect(viewOf(s, 'c').canChallenge).toBe(false)
    s = act(s, 'a', { type: 'pass' })
    s = act(s, 'b', { type: 'pass' })
    expect(s.coins.a).toBe(2)
    expect(s.log.some((e) => e.k === 'stopped')).toBe(true)
  })

  test('a bluffed block challenged: the blocker loses a card, the aid lands', () => {
    let s = table({ a: ['captain', 'captain'], b: ['assassin', 'assassin'], c: ['contessa', 'contessa'] })
    s = act(s, 'a', { type: 'declare', action: 'aid' })
    s = act(s, 'c', { type: 'block', role: 'duke' })
    s = act(s, 'b', { type: 'challenge' })
    s = act(s, 'c', { type: 'lose', card: s.hands.c?.[0] })
    expect(s.coins.a).toBe(4)
  })

  test('a true block challenged: the challenger loses, the block holds', () => {
    let s = table({ a: ['captain', 'captain'], b: ['duke', 'assassin'] })
    s = act(s, 'a', { type: 'declare', action: 'aid' })
    s = act(s, 'b', { type: 'block', role: 'duke' })
    s = act(s, 'a', { type: 'challenge' })
    s = act(s, 'a', { type: 'lose', card: s.hands.a?.[0] })
    expect(s.coins.a).toBe(2)
    expect(s.ids[s.turn]).toBe('b')
    expect(sound(s)).toBeNull()
  })

  test("only the target blocks a steal or an assassination, with the right characters", () => {
    let s = table({ a: ['captain', 'assassin'], b: ['duke', 'duke'], c: ['contessa', 'contessa'] }, { coins: { a: 3 } })
    s = act(s, 'a', { type: 'declare', action: 'assassinate', target: 'b' })
    expect(viewOf(s, 'c').canBlock).toEqual([])
    expect(viewOf(s, 'b').canBlock).toEqual(['contessa'])
    expect(refusal(s, 'b', { type: 'block', role: 'duke' })).toBeTruthy()
    const steal = act(table({ a: ['captain', 'duke'], b: ['duke', 'duke'] }, { options: INQ }), 'a', { type: 'declare', action: 'steal', target: 'b' })
    expect(viewOf(steal, 'b').canBlock).toEqual(['captain', 'inquisitor'])
  })

  test('a Contessa holds: the assassin keeps nothing back', () => {
    let s = table({ a: ['assassin', 'duke'], b: ['contessa', 'duke'] }, { coins: { a: 3 } })
    s = act(s, 'a', { type: 'declare', action: 'assassinate', target: 'b' })
    s = act(s, 'b', { type: 'block', role: 'contessa' })
    s = act(s, 'a', { type: 'pass' })
    expect(s.coins.a).toBe(0)
    expect(s.hands.b).toHaveLength(2)
  })

  test('double danger: a bluffed Contessa caught costs both cards', () => {
    let s = table({ a: ['assassin', 'duke'], b: ['duke', 'captain'], c: ['ambassador', 'ambassador'] }, { coins: { a: 3 } })
    s = act(s, 'a', { type: 'declare', action: 'assassinate', target: 'b' })
    s = act(s, 'b', { type: 'block', role: 'contessa' })
    s = act(s, 'a', { type: 'challenge' })
    s = act(s, 'b', { type: 'lose', card: s.hands.b?.[0] })
    expect(s.hands.b).toHaveLength(0)
    expect(s.out).toEqual(['b'])
    expect(s.coins.b).toBe(0)
    expect(s.ids[s.turn]).toBe('c')
  })

  test('double danger: challenging a true assassin, then letting it land', () => {
    let s = table({ a: ['assassin', 'duke'], b: ['duke', 'captain'], c: ['ambassador', 'ambassador'] }, { coins: { a: 3 } })
    s = act(s, 'a', { type: 'declare', action: 'assassinate', target: 'b' })
    s = act(s, 'b', { type: 'challenge' })
    s = act(s, 'b', { type: 'lose', card: s.hands.b?.[0] })
    // The target may still claim the Contessa after losing the challenge.
    expect(viewOf(s, 'b').canBlock).toEqual(['contessa'])
    s = act(s, 'b', { type: 'pass' })
    expect(s.out).toEqual(['b'])
  })
})

describe('character actions', () => {
  test('steal takes two, or the one there is; never from an empty purse', () => {
    let s = table({ a: ['captain', 'duke'], b: ['duke', 'duke'] }, { coins: { b: 1 } })
    s = act(s, 'a', { type: 'declare', action: 'steal', target: 'b' })
    s = act(s, 'b', { type: 'pass' })
    expect(s.coins.a).toBe(3)
    expect(s.coins.b).toBe(0)
    s = act(s, 'b', { type: 'declare', action: 'income' })
    s.coins.b = 0
    expect(refusal(s, 'a', { type: 'declare', action: 'steal', target: 'b' })).toContain('عملة')
  })

  test('the Ambassador draws two and keeps as many as the hand held', () => {
    let s = table({ a: ['ambassador', 'duke'], b: ['duke', 'captain'] })
    s = act(s, 'a', { type: 'declare', action: 'exchange' })
    s = act(s, 'b', { type: 'pass' })
    expect(s.phase).toBe('exchange')
    const v = viewOf(s, 'a')
    expect(v.exchange?.cards).toHaveLength(4)
    expect(v.exchange?.keep).toBe(2)
    expect(viewOf(s, 'b').exchange).toBeNull()
    expect(sound(s)).toBeNull()
    const pool = v.exchange?.cards.map((c) => c.id) ?? []
    expect(refusal(s, 'a', { type: 'keep', cards: [pool[0]] })).toBeTruthy()
    expect(refusal(s, 'a', { type: 'keep', cards: [pool[0], pool[0]] })).toBeTruthy()
    s = act(s, 'a', { type: 'keep', cards: [pool[2], pool[3]] })
    expect(s.hands.a).toEqual([pool[2] ?? -1, pool[3] ?? -1])
    expect(s.court).toHaveLength(11)
    expect(sound(s)).toBeNull()
  })

  test('the Inquisitor exchanges one, examines a card and may force it back', () => {
    let s = table({ a: ['inquisitor', 'duke'], b: ['contessa', 'captain'] }, { options: INQ })
    s = act(s, 'a', { type: 'declare', action: 'exchange' })
    s = act(s, 'b', { type: 'pass' })
    expect(viewOf(s, 'a').exchange?.cards).toHaveLength(3)
    s = act(s, 'a', { type: 'keep', cards: [...(s.hands.a ?? [])] })
    s = act(s, 'b', { type: 'declare', action: 'income' })
    s = act(s, 'a', { type: 'declare', action: 'examine', target: 'b' })
    s = act(s, 'b', { type: 'pass' })
    expect(s.phase).toBe('examine')
    expect(viewOf(s, 'b').examine).toEqual({ by: 'a', of: 'b', shown: false, card: null })
    const shown = s.hands.b?.[1] ?? -1
    s = act(s, 'b', { type: 'show', card: shown })
    expect(viewOf(s, 'a').examine?.card?.role).toBe('captain')
    expect(viewOf(s, 'b').examine?.card).toBeNull()
    s = act(s, 'a', { type: 'decide', force: true })
    // The card goes back into the court before the new one is drawn: it may come straight back.
    expect(s.hands.b).toHaveLength(2)
    expect(s.hands.b).toContain(15)
    expect(s.log.find((e) => e.k === 'examine')).toMatchObject({ by: 'a', of: 'b', forced: true })
    expect(sound(s)).toBeNull()
  })

  test('the Ambassador table has no examination', () => {
    const s = table({ a: ['ambassador', 'duke'], b: ['duke', 'captain'] })
    expect(refusal(s, 'a', { type: 'declare', action: 'examine', target: 'b' })).toBeTruthy()
  })
})

describe('the clock', () => {
  test('a turn run out takes income; with ten coins, a coup at somebody', () => {
    let s = table({ a: ['duke', 'duke'], b: ['captain', 'captain'] })
    s = tick(s, TURN_MS + 1)
    expect(s.coins.a).toBe(3)
    const rich = table({ a: ['duke', 'duke'], b: ['captain', 'captain'] }, { coins: { a: 11 } })
    const t = tick(rich, TURN_MS + 1)
    expect(t.coins.a).toBe(4)
    expect(t.phase).toBe('lose')
  })

  test('silence lets an action through, and a block hold', () => {
    let s = table({ a: ['captain', 'captain'], b: ['assassin', 'assassin'] })
    s = act(s, 'a', { type: 'declare', action: 'tax' }, 1000)
    s = tick(s, 1000 + RESPOND_MS)
    expect(s.coins.a).toBe(5)
  })

  test('a window does not wait on a phone that is gone; a decision gives it a few seconds', () => {
    let s = table({ a: ['captain', 'captain'], b: ['assassin', 'assassin'], c: ['duke', 'duke'] })
    s = act(s, 'a', { type: 'declare', action: 'tax' }, 0, ['a', 'b'])
    expect(s.phase).toBe('respond')
    s = act(s, 'b', { type: 'pass' }, 0, ['a', 'b'])
    expect(s.coins.a).toBe(5)
    s = coup.settle(s, ctxOf(s.ids, 100, ['a', 'c']))
    expect(s.until).toBe(100 + AWAY_MS)
  })

  test('a card owed and not picked: the first one goes', () => {
    let s = table({ a: ['duke', 'duke'], b: ['contessa', 'captain'] }, { coins: { a: 7 } })
    s = act(s, 'a', { type: 'declare', action: 'coup', target: 'b' }, 0)
    s = tick(s, 60_000)
    expect(rolesIn(s, 'b')).toEqual(['captain'])
  })
})

describe('the round', () => {
  test('the last player in wins; to two wins the next game is dealt, its winner first', () => {
    let s = table({ a: ['duke', 'duke'], b: ['captain'] }, { options: { wins: 2, fifth: 'ambassador' }, coins: { a: 7 }, lost: { b: ['contessa'] } })
    s = act(s, 'a', { type: 'declare', action: 'coup', target: 'b' })
    expect(s.phase).toBe('between')
    expect(s.winner).toBe('a')
    expect(s.wins.a).toBe(1)
    const scores = coup.scores(s)
    expect(scores.find((r) => r.player === 'a')?.score).toBeGreaterThan(scores.find((r) => r.player === 'b')?.score ?? 0)
    expect(refusal(s, 'b', { type: 'next' })).toBeTruthy()
    s = act(s, 'a', { type: 'next' })
    expect(s.gameNo).toBe(2)
    expect(s.ids[s.turn]).toBe('a')
    expect(sound(s)).toBeNull()
  })

  test('enough wins ends the round', () => {
    let s = table({ a: ['duke', 'duke'], b: ['captain'] }, { coins: { a: 7 }, lost: { b: ['contessa'] } })
    s = act(s, 'a', { type: 'declare', action: 'coup', target: 'b' })
    expect(s.phase).toBe('over')
    expect(s.champion).toBe('a')
    expect(coup.wakeAt?.(s)).toBeNull()
    expect(viewOf(s, 'b').champion).toBe('a')
  })

  test('a player out only watches; a late joiner too', () => {
    const s = table({ a: ['duke', 'duke'], b: [], c: ['captain', 'captain'] }, { lost: { b: ['contessa', 'contessa'] } })
    expect(refusal(s, 'b', { type: 'pass' })).toBeTruthy()
    const late = coup.act(s, ctxOf([...s.ids, 'z']), 'z', { type: 'pass' })
    expect(isRefusal(late)).toBe(true)
    const v = coup.view(s, ctxOf([...s.ids, 'z']), 'z').view
    expect(v.dealt).toBe(false)
    expect(v.hand).toEqual([])
  })
})

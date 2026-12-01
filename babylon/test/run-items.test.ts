// Tablets and omens: each one used, what it changes, where it may be used,
// and how many cards it takes.

import { describe, expect, test } from 'bun:test'
import { ERRORS, ITEMS, OMEN_IDS, TABLET_IDS, act, sealText } from '../shared/run'
import type { Card, ItemId, Run } from '../shared/run'
import { card, refusal, step, trialRun } from './run-helpers'

const HAND = [card(1, 2, 'sun'), card(2, 9, 'moon'), card(3, 14, 'star'), card(4, 13, 'spade'), card(5, 14, 'moon')]

/** A trial holding HAND and this item (uid 50). */
function holding(id: ItemId, silver = 0): Run {
  const run = trialRun(HAND, { silver })
  run.items = [{ uid: 50, id }]
  return run
}

const cast = (run: Run, cards?: number[]) => step(run, cards ? { type: 'use', item: 50, cards } : { type: 'use', item: 50 })

describe('tablets and the treasure', () => {
  test.each(TABLET_IDS.map((id) => [id]))('%s levels its hand', (id) => {
    const hand = ITEMS[id].hand
    if (!hand) throw new Error(id)
    const { run, events } = cast(holding(id))
    expect(run.levels[hand]).toBe(2)
    expect(run.items).toEqual([])
    expect(events).toEqual([{ k: 'use', item: id, cards: [], removed: [], level: { hand, to: 2 } }])
  })

  test('the treasure: +8 silver', () => {
    const { run, events } = cast(holding('omen:treasure', 1))
    expect(run.silver).toBe(9)
    expect(events).toEqual([{ k: 'use', item: 'omen:treasure', cards: [], removed: [], silver: 8 }])
  })

  test('used in the bazaar or a trial, not on the map', () => {
    const run = holding('tablet:pair')
    run.stage = 'bazaar'
    expect(cast(run).run.levels.pair).toBe(2)
    run.stage = 'map'
    expect(refusal(act(run, { type: 'use', item: 50 }))).toBe(ERRORS.stage)
  })
})

describe('omens', () => {
  test.each([
    ['omen:sun', 'sun'],
    ['omen:moon', 'moon'],
    ['omen:star', 'star'],
    ['omen:spade', 'spade'],
  ] as const)('%s: up to 3 cards take its suit', (id, suit) => {
    const { run, events } = cast(holding(id), [1, 2, 4])
    expect(run.deck.filter((c) => [1, 2, 4].includes(c.id)).map((c) => c.suit)).toEqual([suit, suit, suit])
    expect(run.hand).toEqual([1, 2, 3, 4, 5])
    expect(events[0]).toMatchObject({ k: 'use', item: id, removed: [] })
    expect(refusal(act(holding(id), { type: 'use', item: 50, cards: [1, 2, 3, 4] }))).toBe(ERRORS.omenCards)
  })

  test('rise: rank +1; an ace stays an ace; only aces: refused', () => {
    const { run } = cast(holding('omen:rise'), [1, 3])
    expect(run.deck.find((c) => c.id === 1)?.rank).toBe(3)
    expect(run.deck.find((c) => c.id === 3)?.rank).toBe(14)
    expect(refusal(act(holding('omen:rise'), { type: 'use', item: 50, cards: [3, 5] }))).toBe(ERRORS.nothing)
  })

  test('clay: gone from the hand and the deck (never the whole hand)', () => {
    const { run, events } = cast(holding('omen:clay'), [2, 4])
    expect(run.hand).toEqual([1, 3, 5])
    expect(run.deck.map((c) => c.id)).toEqual([1, 3, 5])
    expect(events).toEqual([{ k: 'use', item: 'omen:clay', cards: [], removed: [2, 4] }])
    const small = trialRun([card(1, 2, 'sun'), card(2, 3, 'sun')])
    small.items = [{ uid: 50, id: 'omen:clay' }]
    expect(refusal(act(small, { type: 'use', item: 50, cards: [1, 2] }))).toBe(ERRORS.nothing)
  })

  test('twin: a copy with a new id joins the deck and the hand, beside its original', () => {
    const start = holding('omen:twin')
    const id = start.nextCardId
    const { run, events } = cast(start, [4])
    const copy: Card = { id, rank: 13, suit: 'spade', finish: null }
    expect(run.deck).toHaveLength(6)
    expect(run.deck.at(-1)).toEqual(copy)
    expect(run.hand).toEqual([1, 2, 3, 4, id, 5])
    expect(run.nextCardId).toBe(id + 1)
    expect(events).toEqual([{ k: 'use', item: 'omen:twin', cards: [copy], removed: [] }])
    expect(refusal(act(start, { type: 'use', item: 50, cards: [1, 2] }))).toBe(ERRORS.omenCards)
  })

  test.each([
    ['omen:lapis', 'glazed', [1, 2]],
    ['omen:cuneiform', 'inscribed', [1, 2]],
    ['omen:gold', 'golden', [4]],
  ] as const)('%s: %s', (id, finish, cards) => {
    const { run, events } = cast(holding(id), [...cards])
    for (const c of cards) expect(run.deck.find((x) => x.id === c)?.finish).toBe(finish)
    expect(events[0]).toMatchObject({ k: 'use', cards: cards.map((c) => ({ id: c, finish })) })
  })

  test('an omen that changes cards needs a trial and cards from the hand', () => {
    const run = holding('omen:lapis')
    expect(refusal(act(run, { type: 'use', item: 50 }))).toBe(ERRORS.omenCards)
    expect(refusal(act(run, { type: 'use', item: 50, cards: [] }))).toBe(ERRORS.omenCards)
    expect(refusal(act(run, { type: 'use', item: 50, cards: [1, 1] }))).toBe(ERRORS.omenCards)
    expect(refusal(act(run, { type: 'use', item: 50, cards: [77] }))).toBe(ERRORS.notInHand)
    expect(refusal(act(run, { type: 'use', item: 51, cards: [1] }))).toBe(ERRORS.nothing)
    run.stage = 'bazaar'
    expect(refusal(act(run, { type: 'use', item: 50, cards: [1] }))).toBe(ERRORS.omenCards)
  })

  test('every item has a name, a price and words', () => {
    for (const id of [...TABLET_IDS, ...OMEN_IDS]) {
      const info = ITEMS[id]
      expect(info.id).toBe(id)
      expect(info.name.length).toBeGreaterThan(0)
      expect(info.text.length).toBeGreaterThan(0)
      expect(info.price).toBe(id === 'omen:treasure' ? 4 : 3)
    }
  })
})

describe('growing seals\' words', () => {
  test('the bricks, the palm and gilgamesh say what they have gathered', () => {
    expect(sealText({ id: 'bricks', grow: 12 })).toBe('+3 نقاط دائمة لكل ورقة ترميها (هسه +12)')
    expect(sealText({ id: 'palm', grow: 0 })).toBe('+1 مضاعف دائم كل ما تلعب 5 أوراق (هسه +0)')
    expect(sealText({ id: 'gilgamesh', grow: 1 })).toBe('×1.5، ويزيد ×0.5 كل ما تغلب حارس بوابة (هسه ×2.5)')
    expect(sealText({ id: 'scribe', grow: 0 })).toBe('+4 مضاعف')
  })
})

// Tickets and tricks: each one used, what it changes, where it may be used,
// and how many cards it takes.

import { describe, expect, test } from 'bun:test'
import { ERRORS, ITEMS, TRICK_IDS, TICKET_IDS, act, charmText } from '../shared/run'
import type { Card, ItemId, Run } from '../shared/run'
import { card, refusal, step, trialRun } from './run-helpers'

const HAND = [card(1, 2, 'heart'), card(2, 9, 'diamond'), card(3, 14, 'club'), card(4, 13, 'spade'), card(5, 14, 'diamond')]

/** A trial holding HAND and this item (uid 50). */
function holding(id: ItemId, money = 0): Run {
  const run = trialRun(HAND, { money })
  run.items = [{ uid: 50, id }]
  return run
}

const cast = (run: Run, cards?: number[]) => step(run, cards ? { type: 'use', item: 50, cards } : { type: 'use', item: 50 })

describe('tickets and the treasure', () => {
  test.each(TICKET_IDS.map((id) => [id]))('%s levels its hand', (id) => {
    const hand = ITEMS[id].hand
    if (!hand) throw new Error(id)
    const { run, events } = cast(holding(id))
    expect(run.levels[hand]).toBe(2)
    expect(run.items).toEqual([])
    expect(events).toEqual([{ k: 'use', item: id, cards: [], removed: [], level: { hand, to: 2 } }])
  })

  test('the treasure: +8 money', () => {
    const { run, events } = cast(holding('trick:jackpot', 1))
    expect(run.money).toBe(9)
    expect(events).toEqual([{ k: 'use', item: 'trick:jackpot', cards: [], removed: [], money: 8 }])
  })

  test('used in the shop or a trial, not on the map', () => {
    const run = holding('ticket:pair')
    run.stage = 'shop'
    expect(cast(run).run.levels.pair).toBe(2)
    run.stage = 'map'
    expect(refusal(act(run, { type: 'use', item: 50 }))).toBe(ERRORS.stage)
  })
})

describe('tricks', () => {
  test.each([
    ['trick:heart', 'heart'],
    ['trick:diamond', 'diamond'],
    ['trick:club', 'club'],
    ['trick:spade', 'spade'],
  ] as const)('%s: up to 3 cards take its suit', (id, suit) => {
    const { run, events } = cast(holding(id), [1, 2, 4])
    expect(run.deck.filter((c) => [1, 2, 4].includes(c.id)).map((c) => c.suit)).toEqual([suit, suit, suit])
    expect(run.hand).toEqual([1, 2, 3, 4, 5])
    expect(events[0]).toMatchObject({ k: 'use', item: id, removed: [] })
    expect(refusal(act(holding(id), { type: 'use', item: 50, cards: [1, 2, 3, 4] }))).toBe(ERRORS.trickCards)
  })

  test('rise: rank +1; an ace stays an ace; only aces: refused', () => {
    const { run } = cast(holding('trick:rise'), [1, 3])
    expect(run.deck.find((c) => c.id === 1)?.rank).toBe(3)
    expect(run.deck.find((c) => c.id === 3)?.rank).toBe(14)
    expect(refusal(act(holding('trick:rise'), { type: 'use', item: 50, cards: [3, 5] }))).toBe(ERRORS.nothing)
  })

  test('clay: gone from the hand and the deck (never the whole hand)', () => {
    const { run, events } = cast(holding('trick:vanish'), [2, 4])
    expect(run.hand).toEqual([1, 3, 5])
    expect(run.deck.map((c) => c.id)).toEqual([1, 3, 5])
    expect(events).toEqual([{ k: 'use', item: 'trick:vanish', cards: [], removed: [2, 4] }])
    const small = trialRun([card(1, 2, 'heart'), card(2, 3, 'heart')])
    small.items = [{ uid: 50, id: 'trick:vanish' }]
    expect(refusal(act(small, { type: 'use', item: 50, cards: [1, 2] }))).toBe(ERRORS.nothing)
  })

  test('twin: a copy with a new id joins the deck and the hand, beside its original', () => {
    const start = holding('trick:copy')
    const id = start.nextCardId
    const { run, events } = cast(start, [4])
    const copy: Card = { id, rank: 13, suit: 'spade', finish: null }
    expect(run.deck).toHaveLength(6)
    expect(run.deck.at(-1)).toEqual(copy)
    expect(run.hand).toEqual([1, 2, 3, 4, id, 5])
    expect(run.nextCardId).toBe(id + 1)
    expect(events).toEqual([{ k: 'use', item: 'trick:copy', cards: [copy], removed: [] }])
    expect(refusal(act(start, { type: 'use', item: 50, cards: [1, 2] }))).toBe(ERRORS.trickCards)
  })

  test.each([
    ['trick:gloss', 'gloss', [1, 2]],
    ['trick:engrave', 'engraved', [1, 2]],
    ['trick:gild', 'golden', [4]],
  ] as const)('%s: %s', (id, finish, cards) => {
    const { run, events } = cast(holding(id), [...cards])
    for (const c of cards) expect(run.deck.find((x) => x.id === c)?.finish).toBe(finish)
    expect(events[0]).toMatchObject({ k: 'use', cards: cards.map((c) => ({ id: c, finish })) })
  })

  test('an trick that changes cards needs a trial and cards from the hand', () => {
    const run = holding('trick:gloss')
    expect(refusal(act(run, { type: 'use', item: 50 }))).toBe(ERRORS.trickCards)
    expect(refusal(act(run, { type: 'use', item: 50, cards: [] }))).toBe(ERRORS.trickCards)
    expect(refusal(act(run, { type: 'use', item: 50, cards: [1, 1] }))).toBe(ERRORS.trickCards)
    expect(refusal(act(run, { type: 'use', item: 50, cards: [77] }))).toBe(ERRORS.notInHand)
    expect(refusal(act(run, { type: 'use', item: 51, cards: [1] }))).toBe(ERRORS.nothing)
    run.stage = 'shop'
    expect(refusal(act(run, { type: 'use', item: 50, cards: [1] }))).toBe(ERRORS.trickCards)
  })

  test('every item has a name, a price and words', () => {
    for (const id of [...TICKET_IDS, ...TRICK_IDS]) {
      const info = ITEMS[id]
      expect(info.id).toBe(id)
      expect(info.name.length).toBeGreaterThan(0)
      expect(info.text.length).toBeGreaterThan(0)
      expect(info.price).toBe(id === 'trick:jackpot' ? 4 : 3)
    }
  })
})

describe('growing charms\' words', () => {
  test('the bricks, the palm and gilgamesh say what they have gathered', () => {
    expect(charmText({ id: 'fireplace', grow: 12 })).toBe('+3 نقاط دائمة لكل ورقة ترميها (الآن +12)')
    expect(charmText({ id: 'orchid', grow: 0 })).toBe('+1 مضاعف دائم كلما لعبت 5 أوراق (الآن +0)')
    expect(charmText({ id: 'eagle', grow: 1 })).toBe('×1.5، ويزيد ×0.5 كلما تغلّبت على موزّع طابق (الآن ×2.5)')
    expect(charmText({ id: 'watch', grow: 0 })).toBe('+4 مضاعف')
  })
})

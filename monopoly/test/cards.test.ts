import { afterEach, describe, expect, test } from 'bun:test'
import type { State } from '@engine/games/monopoly/rules'
import { CHANCE, CHEST, type DeckId } from '@shared/data/cards'
import { act, cashOf, dice, fairDice, kinds, own, put, since, table, topCard, tick } from './helpers'

afterEach(fairDice)

/** a is one roll of 1+2 from a deck's space, its card on top. */
function drawing(deck: DeckId, card: number, tile = deck === 'chance' ? 7 : 2, ids = ['a', 'b', 'c'], options = {}): State {
  const s = table(ids, { options })
  topCard(s, deck, card)
  put(s, 'a', tile === 2 ? 39 : tile - 3)
  return s
}

function draw(s: State): State {
  dice(1, 2)
  return act(s, 'a', { type: 'roll' })
}

const at = (s: State): number => s.p.a?.at ?? -1

describe('every chance card', () => {
  test('a card goes back under its deck', () => {
    const s = draw(drawing('chance', 7))
    expect(s.decks.chance.at(-1)).toBe(7)
    expect(s.decks.chance[0]).not.toBe(7)
    expect(s.decks.chance).toHaveLength(16)
  })

  test('advance: to the tower, unowned opens the choice', () => {
    const s = draw(drawing('chance', 0))
    expect(at(s)).toBe(39)
    expect(s.offer).toBe(39)
  })

  test('advance: to GO pays the 200', () => {
    const s = draw(drawing('chance', 1))
    expect(at(s)).toBe(0)
    expect(cashOf(s, 'a')).toBe(1700)
  })

  test('advance: past GO collects, short of it does not', () => {
    const past = draw(drawing('chance', 2, 36)) // to 24
    expect(at(past)).toBe(24)
    expect(cashOf(past, 'a')).toBe(1700)
    const short = draw(drawing('chance', 2, 7))
    expect(at(short)).toBe(24)
    expect(cashOf(short, 'a')).toBe(1500)
    const school = draw(drawing('chance', 3, 22)) // to 11, round the corner
    expect(at(school)).toBe(11)
    expect(cashOf(school, 'a')).toBe(1700)
  })

  test('advance: the move is a card\'s, and rent is the normal rent', () => {
    const s0 = drawing('chance', 13, 7, ['a', 'b'], { rent: 'auto' }) // to 5, past GO
    own(s0, 'b', [5])
    const s = draw(s0)
    expect(at(s)).toBe(5)
    expect(cashOf(s, 'a')).toBe(1500 + 200 - 25)
    expect(since(s0, s).find((e) => e.k === 'move' && e.why === 'card')).toMatchObject({ from: 7, to: 5, steps: 38 })
  })

  test('nearest station, from each chance space', () => {
    for (const [from, to] of [[7, 15], [22, 25], [36, 5]] as const) {
      const s = draw(drawing('chance', 5, from))
      expect(at(s)).toBe(to)
      expect(s.offer).toBe(to)
      expect(cashOf(s, 'a')).toBe(from === 36 ? 1700 : 1500)
    }
  })

  test('nearest utility, from each chance space', () => {
    for (const [from, to] of [[7, 12], [22, 28], [36, 12]] as const) {
      const s = draw(drawing('chance', 6, from))
      expect(at(s)).toBe(to)
      expect(s.offer).toBe(to)
    }
  })

  test('gain', () => {
    expect(cashOf(draw(drawing('chance', 15)), 'a')).toBe(1650)
    expect(cashOf(draw(drawing('chance', 7)), 'a')).toBe(1550)
  })

  test('the jail card is held, out of the deck', () => {
    const s0 = drawing('chance', 8)
    const s = draw(s0)
    expect(s.p.a?.cards).toEqual(['chance'])
    expect(s.decks.chance).toHaveLength(15)
    expect(s.decks.chance).not.toContain(8)
    expect(since(s0, s)).toContainEqual({ k: 'jailCard', who: 'a', deck: 'chance', delta: 1 })
  })

  test('back three: no pay, and the new space resolves fully', () => {
    const tax = draw(drawing('chance', 9, 7)) // to 4
    expect(at(tax)).toBe(4)
    expect(cashOf(tax, 'a')).toBe(1300)
    const street = draw(drawing('chance', 9, 22)) // to 19
    expect(at(street)).toBe(19)
    expect(street.offer).toBe(19)
    // Onto a chest: chains into its card.
    const s0 = drawing('chance', 9, 36)
    topCard(s0, 'chest', 1)
    const chain = draw(s0)
    expect(at(chain)).toBe(33)
    expect(cashOf(chain, 'a')).toBe(1700)
    expect(since(s0, chain).filter((e) => e.k === 'card')).toEqual([
      { k: 'card', who: 'a', deck: 'chance', card: 9 },
      { k: 'card', who: 'a', deck: 'chest', card: 1 },
    ])
  })

  test('to jail: directly, no 200, and the turn ends', () => {
    const s0 = drawing('chance', 10, 36)
    const s = draw(s0)
    expect(at(s)).toBe(10)
    expect(s.p.a?.jail).toBe(0)
    expect(cashOf(s, 'a')).toBe(1500)
    expect(s.turn).toBe('b')
    expect(kinds(s0, s)).toEqual(['roll', 'move', 'card', 'jailed', 'turn'])
  })

  test('to jail after doubles ends the turn too', () => {
    const s0 = drawing('chance', 10, 7)
    put(s0, 'a', 5)
    dice(1, 1)
    const s = act(s0, 'a', { type: 'roll' })
    expect(s.turn).toBe('b')
    expect(s.again).toBe(false)
  })

  test('repairs count houses and hotels', () => {
    const s0 = drawing('chance', 11)
    own(s0, 'a', [1, 3], 2)
    own(s0, 'a', [37, 39], 5)
    const s = draw(s0)
    expect(cashOf(s, 'a')).toBe(1500 - 4 * 25 - 2 * 100)
  })

  test('a fine', () => {
    expect(cashOf(draw(drawing('chance', 12)), 'a')).toBe(1485)
  })

  test('pay each player still in', () => {
    const s0 = drawing('chance', 14, 7, ['a', 'b', 'c', 'd'])
    s0.out.push('d')
    if (s0.p.d) s0.p.d.cash = 0
    const s = draw(s0)
    expect(cashOf(s, 'a')).toBe(1400)
    expect(cashOf(s, 'b')).toBe(1550)
    expect(cashOf(s, 'c')).toBe(1550)
    expect(cashOf(s, 'd')).toBe(0)
  })
})

describe('every chest card', () => {
  const plain: readonly [number, number][] = [[1, 200], [2, -50], [3, 50], [6, 100], [7, 20], [9, 100], [10, -100], [11, -50], [12, 25], [14, 10], [15, 100]]
  for (const [card, amount] of plain) {
    test(`${CHEST[card]?.title ?? ''}: ${String(amount)}`, () => {
      const s = draw(drawing('chest', card))
      // a passed GO on the way to the chest at 2.
      expect(cashOf(s, 'a')).toBe(1700 + amount)
      expect(CHEST[card]?.effect.k).toBe(amount > 0 ? 'gain' : 'pay')
    })
  }

  test('to GO', () => {
    const s = draw(drawing('chest', 0, 17 + 0, ['a', 'b']))
    expect(s.p.a?.at).toBe(0)
  })

  test('the jail card', () => {
    const s = draw(drawing('chest', 4))
    expect(s.p.a?.cards).toEqual(['chest'])
    expect(s.decks.chest).not.toContain(4)
  })

  test('to jail', () => {
    const s = draw(drawing('chest', 5))
    expect(s.p.a?.at).toBe(10)
    expect(s.turn).toBe('b')
  })

  test('everyone pays the drawer, and a short one owes it', () => {
    const s0 = drawing('chest', 8, 2, ['a', 'b', 'c'])
    if (s0.p.c) s0.p.c.cash = 5
    const s = draw(s0)
    expect(cashOf(s, 'a')).toBe(1700 + 10)
    expect(cashOf(s, 'b')).toBe(1490)
    expect(s.debts).toHaveLength(1)
    expect(s.debts[0]).toMatchObject({ who: 'c', to: 'a', amount: 10, why: 'card' })
    expect(s.turn).toBe('a')
  })

  test('road works price houses and hotels by their own numbers', () => {
    const s0 = drawing('chest', 13)
    own(s0, 'a', [1, 3], 1)
    own(s0, 'a', [37, 39], 5)
    const s = draw(s0)
    expect(cashOf(s, 'a')).toBe(1700 - 2 * 40 - 2 * 115)
  })
})

describe('a shortfall on any of them is a debt', () => {
  test('a fine', () => {
    const s0 = drawing('chance', 12, 7, ['a', 'b'])
    if (s0.p.a) s0.p.a.cash = 5
    const s = draw(s0)
    expect(s.debts[0]).toMatchObject({ who: 'a', to: 'bank', amount: 15, why: 'card' })
    expect(s.log.at(-1)?.e).toMatchObject({ k: 'debt' })
  })

  test('paying each in turn: as many debts as players, cleared in order', () => {
    const s0 = drawing('chance', 14, 7, ['a', 'b', 'c'])
    if (s0.p.a) s0.p.a.cash = 60
    let s = draw(s0)
    expect(cashOf(s, 'a')).toBe(10)
    expect(s.debts).toHaveLength(1)
    expect(s.debts[0]).toMatchObject({ who: 'a', to: 'c', amount: 50 })
    own(s, 'a', [1])
    s = act(s, 'a', { type: 'mortgage', tile: 1 })
    expect(cashOf(s, 'a')).toBe(40)
    own(s, 'a', [37])
    s = act(s, 'a', { type: 'mortgage', tile: 37 })
    expect(s.debts).toHaveLength(0)
    expect(cashOf(s, 'c')).toBe(1550)
  })

  test('repairs', () => {
    const s0 = drawing('chance', 11, 7, ['a', 'b'])
    own(s0, 'a', [1, 3], 2)
    if (s0.p.a) s0.p.a.cash = 0
    const s = draw(s0)
    expect(s.debts[0]).toMatchObject({ amount: 100 })
  })
})

describe('the decks', () => {
  test('sixteen cards each, the board\'s own', () => {
    expect(CHANCE).toHaveLength(16)
    expect(CHEST).toHaveLength(16)
    const s = table(['a', 'b'])
    expect([...s.decks.chance].sort((x, y) => x - y)).toEqual(CHANCE.map((_, i) => i))
  })

  test('the next draw is the next card', () => {
    const s0 = table(['a', 'b'])
    s0.decks.chest = [14, 15, ...s0.decks.chest.filter((c) => c !== 14 && c !== 15)]
    put(s0, 'a', 39)
    let s = draw(s0)
    expect(cashOf(s, 'a')).toBe(1710)
    s = act(s, 'a', { type: 'end' })
    put(s, 'b', 39)
    dice(1, 2)
    s = tick(s, s.until)
    expect(cashOf(s, 'b')).toBe(1800)
  })
})

import { afterEach, describe, expect, test } from 'bun:test'
import { monopoly } from '@engine/games/monopoly'
import { RENT_HOLD_MS, type State } from '@engine/games/monopoly/rules'
import { lastRoll, statusLine } from '@/features/monopoly/hud/lib/status-line'
import { act, cashOf, dice, fairDice, kinds, own, put, refusal, ringOf, since, table, tick, topCard, viewOf } from './helpers'

afterEach(fairDice)

const AUTO = { options: { rent: 'auto' as const } }

/** a walks onto a tile by the dice given; the rule is `auto` so the money is the proof. */
function rentOn(tile: number, set: (s: State) => void, faces: [number, number] = [1, 2]): State {
  let s = table(['a', 'b', 'c'], AUTO)
  put(s, 'a', tile - faces[0] - faces[1])
  set(s)
  dice(...faces)
  s = act(s, 'a', { type: 'roll' })
  return s
}

const paid = (s: State): number => 1500 - cashOf(s, 'a')

describe('what a space charges', () => {
  test('a bare street', () => {
    const s = rentOn(3, (t) => {
      own(t, 'b', [3])
    })
    expect(paid(s)).toBe(4)
    expect(cashOf(s, 'b')).toBe(1504)
    expect(s.p.b?.stats.rentEarned).toBe(4)
    expect(s.p.a?.stats.rentPaid).toBe(4)
  })

  test('a complete set unimproved doubles, unless a deed in it is mortgaged', () => {
    const doubled = rentOn(3, (t) => {
      own(t, 'b', [1, 3])
    })
    expect(paid(doubled)).toBe(8)
    const not = rentOn(3, (t) => {
      own(t, 'b', [3])
      own(t, 'b', [1], 0, true)
    })
    expect(paid(not)).toBe(4)
  })

  test('houses and a hotel, on the deed\'s own line', () => {
    const rents = [20, 60, 180, 320, 450]
    for (let level = 1; level <= 5; level++) {
      const s = rentOn(3, (t) => {
        own(t, 'b', [1], Math.max(1, level - 1))
        own(t, 'b', [3], level)
      })
      expect(paid(s)).toBe(rents[level - 1] ?? 0)
    }
  })

  test('mortgaged: nothing', () => {
    const s = table(['a', 'b'], AUTO)
    own(s, 'b', [3], 0, true)
    dice(1, 2)
    const t = act(s, 'a', { type: 'roll' })
    expect(cashOf(t, 'a')).toBe(1500)
    expect(kinds(s, t)).toEqual(['roll', 'move', 'land'])
  })

  test('your own deed: nothing', () => {
    const s = table(['a', 'b'], AUTO)
    own(s, 'a', [3])
    dice(1, 2)
    const t = act(s, 'a', { type: 'roll' })
    expect(cashOf(t, 'a')).toBe(1500)
    expect(kinds(s, t)).toEqual(['roll', 'move', 'land'])
  })

  test('stations pay by how many are owned, mortgaged ones counted', () => {
    const owned = [[5], [5, 15], [5, 15, 25], [5, 15, 25, 35]]
    const due = [25, 50, 100, 200]
    owned.forEach((list, i) => {
      const s = rentOn(5, (t) => {
        own(t, 'b', list.filter((x) => x === 5))
        own(t, 'b', list.filter((x) => x !== 5), 0, true)
      })
      expect(paid(s)).toBe(due[i] ?? 0)
    })
  })

  test('utilities: 4 or 10 times the dice, a mortgaged one still counted', () => {
    const one = rentOn(12, (t) => {
      own(t, 'b', [12])
    }, [2, 3])
    expect(paid(one)).toBe(20)
    const two = rentOn(12, (t) => {
      own(t, 'b', [12])
      own(t, 'b', [28], 0, true)
    }, [2, 3])
    expect(paid(two)).toBe(50)
  })

  test('the owner in jail still collects', () => {
    const s = rentOn(3, (t) => {
      own(t, 'b', [3])
      if (t.p.b) {
        t.p.b.at = 10
        t.p.b.jail = 1
      }
    })
    expect(paid(s)).toBe(4)
  })
})

describe('the card rents', () => {
  /** a lands on Chance at 7 and draws a card sending them on. */
  function drawn(card: number, set: (s: State) => void): State {
    const s = table(['a', 'b', 'c'], AUTO)
    topCard(s, 'chance', card)
    put(s, 'a', 4)
    set(s)
    return s
  }

  test('nearest station: double the rent', () => {
    let s = drawn(4, (t) => {
      own(t, 'b', [15, 25])
    })
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    expect(s.p.a?.at).toBe(15)
    expect(paid(s)).toBe(100)
    expect(s.log.find((l) => l.e.k === 'rentDue')?.e).toMatchObject({ amount: 100, times: 2, ask: false })
  })

  test('nearest utility, owned: rolls afresh and pays ten times, the turn\'s doubles untouched', () => {
    let s = drawn(6, (t) => {
      own(t, 'b', [12])
    })
    dice(1, 2, 6, 6)
    const before = s
    s = act(s, 'a', { type: 'roll' })
    expect(s.p.a?.at).toBe(12)
    expect(paid(s)).toBe(120)
    expect(s.step).toBe('after')
    expect(s.again).toBe(false)
    expect(s.dice).toEqual([6, 6])
    const shown = since(before, s).filter((e) => e.k === 'roll')
    expect(shown[1]).toEqual({ k: 'roll', who: 'a', dice: [6, 6], doubles: false, streak: 0, rent: true })
    expect(since(before, s).find((e) => e.k === 'rentDue')).toMatchObject({ amount: 120, times: 10 })
  })

  test('after a double, the utility\'s rent roll leaves the second go to the turn and to the phone', () => {
    let s = drawn(6, (t) => {
      put(t, 'a', 1)
      own(t, 'b', [12])
    })
    dice(3, 3, 2, 1)
    s = act(s, 'a', { type: 'roll' })
    expect(s.p.a?.at).toBe(12)
    expect(paid(s)).toBe(30)
    expect(s.step).toBe('roll')
    const v = viewOf(s, 'a')
    expect(lastRoll(v)).toMatchObject({ dice: [3, 3], doubles: true })
    expect(statusLine(v, 'a')).toBe('دبل! ارمي مرة ثانية')
  })

  test('nearest utility, unowned: the normal choice opens', () => {
    let s = drawn(6, () => undefined)
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    expect(s.step).toBe('decide')
    expect(s.offer).toBe(12)
    s = act(s, 'a', { type: 'buy' })
    expect(s.tiles[12]?.owner).toBe('a')
  })

  test('nearest utility, mortgaged: no dice, no rent', () => {
    let s = drawn(6, (t) => {
      own(t, 'b', [12], 0, true)
    })
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    expect(paid(s)).toBe(0)
  })
})

describe('the owner must ask', () => {
  function landed(ids = ['a', 'b', 'c']): State {
    const s = table(ids)
    own(s, 'b', [3])
    dice(1, 2)
    return act(s, 'a', { type: 'roll' })
  }

  test('landing opens it, and only the owner\'s phone rings', () => {
    const s = landed()
    expect(viewOf(s, 'a').rents).toMatchObject([{ tile: 3, owner: 'b', payer: 'a', amount: 4 }])
    expect(s.rents[0]?.holdUntil).toBe(s.busyUntil + RENT_HOLD_MS)
    expect(s.log.at(-1)?.e).toEqual({ k: 'rentDue', tile: 3, owner: 'b', payer: 'a', amount: 4, ask: true })
    expect(cashOf(s, 'a')).toBe(1500)
    expect(viewOf(s, 'b').can.askRent).toBe(true)
    expect(viewOf(s, 'c').can.askRent).toBe(false)
    expect(ringOf(s, 'b')).toBe('اطلب الإيجار من علي!')
    expect(s.step).toBe('after')
  })

  test('asking makes it due', () => {
    const s = landed()
    const t = act(s, 'b', { type: 'askRent' })
    expect(cashOf(t, 'a')).toBe(1496)
    expect(cashOf(t, 'b')).toBe(1504)
    expect(t.rents).toEqual([])
    expect(kinds(s, t)).toEqual(['rentAsked', 'cash'])
    expect(refusal(t, 'b', { type: 'askRent' })).toBe('ماكو إيجار تطلبه')
  })

  test('only the owner may ask', () => {
    expect(refusal(landed(), 'c', { type: 'askRent' })).toBe('هذا مو ملكك')
  })

  test('the next roll by anyone closes it unasked, but not before the hold ends', () => {
    // c owns the space, so b, the next to roll, is somebody else's roll to hold.
    let s = table(['a', 'b', 'c'])
    own(s, 'c', [3])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    s = act(s, 'a', { type: 'end' })
    expect(s.turn).toBe('b')
    const hold = s.rents[0]?.holdUntil ?? 0
    expect(refusal(s, 'b', { type: 'roll' }, hold - 1)).toContain('صاحب الملك')
    expect(viewOf(s, 'b', hold - 1).can.rollHeldUntil).toBe(hold)
    expect(viewOf(s, 'b', hold).can.rollHeldUntil).toBe(0)
    const before = s
    dice(2, 3)
    s = act(s, 'b', { type: 'roll' }, hold)
    expect(s.rents).toEqual([])
    expect(since(before, s)[0]).toEqual({ k: 'rentMissed', tile: 3, owner: 'c', payer: 'a', amount: 4 })
    expect(cashOf(s, 'a')).toBe(1500)
  })

  test('the owner next to roll is never held: rolling unasked is their own loss', () => {
    let s = landed()
    s = act(s, 'a', { type: 'end' })
    expect(s.turn).toBe('b')
    const hold = s.rents[0]?.holdUntil ?? 0
    expect(viewOf(s, 'b', hold - 1).can.rollHeldUntil).toBe(0)
    expect(viewOf(s, 'b', hold - 1).can.askRent).toBe(true)
    const before = s
    dice(1, 2)
    s = act(s, 'b', { type: 'roll' }, hold - 1)
    expect(s.rents).toEqual([])
    expect(since(before, s)[0]).toEqual({ k: 'rentMissed', tile: 3, owner: 'b', payer: 'a', amount: 4 })
    expect(cashOf(s, 'a')).toBe(1500)
  })

  test('after the turn has moved on the owner may still ask until that roll', () => {
    let s = landed()
    s = act(s, 'a', { type: 'end' })
    s = act(s, 'b', { type: 'askRent' })
    expect(cashOf(s, 'a')).toBe(1496)
    expect(s.turn).toBe('b')
    expect(s.step).toBe('roll')
  })

  test('a double\'s second roll is the payer\'s own: never held, and their rents stay open for the owner', () => {
    let s = table(['a', 'b', 'c'])
    own(s, 'b', [5, 8])
    put(s, 'a', 1)
    dice(2, 2)
    s = act(s, 'a', { type: 'roll' }) // 5: b's station, 25
    expect(s.step).toBe('roll')
    expect(s.rents).toHaveLength(1)
    const early = s.busyUntil + 1
    expect(early).toBeLessThan(s.rents[0]?.holdUntil ?? 0)
    expect(viewOf(s, 'a', early).can.rollHeldUntil).toBe(0)
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' }, early) // 8: b's street, 6
    expect(s.rents.map((r) => r.tile)).toEqual([5, 8])
    expect(ringOf(s, 'b')).toBe('اطلب الإيجار من علي!')
    const before = s
    s = act(s, 'b', { type: 'askRent' })
    expect(kinds(before, s)).toEqual(['rentAsked', 'cash', 'rentAsked', 'cash'])
    expect(s.rents).toEqual([])
    expect(cashOf(s, 'a')).toBe(1500 - 25 - 6)
  })

  test('the next player\'s roll closes every rent left open, waiting for the owners it is not', () => {
    let s = table(['a', 'b', 'c'])
    own(s, 'b', [5])
    own(s, 'c', [8])
    put(s, 'a', 1)
    dice(2, 2)
    s = act(s, 'a', { type: 'roll' }) // 5: b's
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' }) // 8: c's
    s = act(s, 'a', { type: 'end' })
    expect(s.turn).toBe('b')
    // b's own rent never holds b; c's does, until its hold ends.
    const cHold = s.rents.find((r) => r.owner === 'c')?.holdUntil ?? 0
    expect(viewOf(s, 'b', cHold - 1).can.rollHeldUntil).toBe(cHold)
    expect(refusal(s, 'b', { type: 'roll' }, cHold - 1)).toContain('صاحب الملك')
    const before = s
    dice(3, 4)
    s = act(s, 'b', { type: 'roll' }, cHold)
    expect(s.rents).toEqual([])
    expect(since(before, s).flatMap((e) => (e.k === 'rentMissed' ? [e.owner] : []))).toEqual(['b', 'c'])
    expect(cashOf(s, 'a')).toBe(1500)
  })

  test('a computer owner asks by itself, soon after the theatre', () => {
    let s = table(['a'], { options: { bots: 1 } })
    own(s, 'bot:1', [3])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    expect(s.botAt).toBeGreaterThanOrEqual(s.busyUntil + 700)
    expect(s.botAt).toBeLessThanOrEqual(s.busyUntil + 1500)
    s = tick(s, s.botAt)
    expect(s.rents).toEqual([])
    expect(cashOf(s, 'a')).toBe(1496)
  })

  test('an absent owner is asked for by the brain, five seconds gone', () => {
    let s = table(['a', 'b'])
    own(s, 'b', [3])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' }, s.busyUntil + 1, ['a'])
    expect(s.away.b).toBeDefined()
    s = tick(s, s.botAt, ['a'])
    expect(s.rents).toEqual([])
    expect(cashOf(s, 'b')).toBe(1504)
  })
})

describe('the auto rule', () => {
  test('pays at once', () => {
    const s = table(['a', 'b'], AUTO)
    own(s, 'b', [3])
    dice(1, 2)
    const t = act(s, 'a', { type: 'roll' })
    expect(t.rents).toEqual([])
    expect(cashOf(t, 'a')).toBe(1496)
    expect(since(s, t).find((e) => e.k === 'rentDue')).toMatchObject({ ask: false })
  })
})

describe('a game saved before the rents were a list', () => {
  test('comes back with its one open rent, and plays on', () => {
    let s = table(['a', 'b', 'c'])
    own(s, 'b', [3])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    const old = structuredClone(s) as Omit<State, 'rents'> & { rents?: unknown; rent?: unknown }
    old.rent = old.rents && Array.isArray(old.rents) ? old.rents[0] : null
    delete old.rents
    const back = monopoly.revive?.(JSON.parse(JSON.stringify(old)))
    expect(back?.rents).toEqual(s.rents)
    expect(back && 'rent' in back).toBe(false)
    if (!back) return
    const t = act(back, 'b', { type: 'askRent' })
    expect(cashOf(t, 'a')).toBe(1496)
  })
})


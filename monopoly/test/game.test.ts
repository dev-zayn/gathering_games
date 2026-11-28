import { afterEach, describe, expect, test } from 'bun:test'
import { isRefusal } from '@engine/engine'
import { ENGINES } from '@engine/games'
import { botMove, isBot, monopoly } from '@engine/games/monopoly'
import { AWAY_MS, CAP_MIN, LOG_SIZE, ORDER_MS, PICK_MS, VIEW_LOG, type State } from '@engine/games/monopoly/rules'
import { DEEDS } from '@shared/data/board'
import { TOKEN_IDS } from '@shared/data/tokens'
import { DEFAULT_OPTIONS, type RoomView } from '@shared/protocol'
import { T0, act, cashOf, ctxOf, dice, fairDice, kinds, own, put, refusal, ringOf, since, table, tick, viewOf } from './helpers'

afterEach(fairDice)

const IDS = ['a', 'b', 'c']

function fresh(ids = IDS, options = {}): State {
  return monopoly.start(ctxOf(ids), { ...DEFAULT_OPTIONS, ...options })
}

function picked(ids = IDS, options = {}): State {
  let s = fresh(ids, options)
  ids.forEach((id, i) => {
    s = act(s, id, { type: 'pick', token: TOKEN_IDS[i] })
  })
  return s
}

describe('the options', () => {
  test('fills in what is missing and refuses nonsense', () => {
    expect(monopoly.options({})).toEqual(DEFAULT_OPTIONS)
    expect(monopoly.options({ rent: 'auto', limitMin: 30, pot: true, goDouble: true, quickStart: true, bots: 3 })).toEqual({ rent: 'auto', limitMin: 30, pot: true, goDouble: true, quickStart: true, bots: 3 })
    for (const bad of [{ rent: 'x' }, { limitMin: 45 }, { pot: 1 }, { bots: 9 }, { bots: 1.5 }, { goDouble: 'yes' }]) expect(isRefusal(monopoly.options(bad))).toBe(true)
  })

  test('the engine is in the room\'s table', () => {
    expect(ENGINES.monopoly.id).toBe('monopoly')
    expect(isBot('bot:1')).toBe(true)
    expect(isBot('a')).toBe(false)
  })
})

describe('the start', () => {
  test('1500 each, computer players after the humans with Iraqi names', () => {
    const s = fresh(['a', 'b'], { bots: 2 })
    expect(s.seats).toEqual(['a', 'b', 'bot:1', 'bot:2'])
    const v = viewOf(s, 'a')
    expect(v.players.map((p) => p.cash)).toEqual([1500, 1500, 1500, 1500])
    expect(v.players.map((p) => p.name)).toEqual(['علي', 'بشير', 'الحجّي', 'أم علي'])
    expect(v.players.map((p) => p.bot)).toEqual([false, false, true, true])
    expect(v.phase).toBe('pick')
    expect(v.houses).toBe(32)
    expect(v.hotels).toBe(12)
    expect(v.until).toBe(T0 + PICK_MS)
    expect(v.endsAt).toBe(T0 + CAP_MIN * 60_000)
  })

  test('tokens: first come first served', () => {
    let s = fresh()
    expect(viewOf(s, 'a').can.pick).toBe(true)
    s = act(s, 'a', { type: 'pick', token: 'camel' })
    expect(viewOf(s, 'a').can.pick).toBe(false)
    expect(refusal(s, 'b', { type: 'pick', token: 'camel' })).toBe('واحد لحگك عليها')
    expect(refusal(s, 'a', { type: 'pick', token: 'fish' })).toBe('اخترت قطعتك خلاص')
    expect(refusal(s, 'b', { type: 'pick', token: 'bmw' })).toBe('هاي القطعة مو معروفة')
    expect(refusal(s, 'b', { type: 'roll' })).toBe('مو هسه')
    expect(s.log.at(-1)?.e).toEqual({ k: 'picked', who: 'a', token: 'camel' })
  })

  test('25 seconds, then a free one is given', () => {
    let s = fresh()
    s = act(s, 'a', { type: 'pick', token: 'tuktuk' })
    const before = s
    s = tick(s, s.until)
    expect(s.phase).toBe('order')
    expect(s.p.b?.token).toBe('istikan')
    expect(s.p.c?.token).toBe('dallah')
    expect(since(before, s).map((e) => e.k)).toEqual(['picked', 'picked'])
    expect(s.until).toBe(s.busyUntil + ORDER_MS)
  })

  test('everyone rolls both dice, the highest goes first and the order runs on by seat', () => {
    let s = picked()
    expect(s.phase).toBe('order')
    expect(viewOf(s, 'a').can.orderRoll).toBe(true)
    dice(1, 2)
    s = act(s, 'a', { type: 'orderRoll' })
    expect(viewOf(s, 'a').orderRolls).toMatchObject({ a: [1, 2], b: null, c: null })
    expect(viewOf(s, 'a').can.orderRoll).toBe(false)
    expect(refusal(s, 'a', { type: 'orderRoll' })).toBe('رميت خلاص')
    dice(6, 5)
    s = act(s, 'b', { type: 'orderRoll' })
    dice(2, 2)
    const before = s
    s = act(s, 'c', { type: 'orderRoll' })
    expect(s.phase).toBe('play')
    expect(s.order).toEqual(['b', 'c', 'a'])
    expect(s.turn).toBe('b')
    expect(s.round).toBe(1)
    expect(s.step).toBe('roll')
    expect(kinds(before, s)).toEqual(['orderRoll', 'orderSet', 'turn'])
    expect(viewOf(s, 'a').players.map((p) => p.id)).toEqual(['b', 'c', 'a'])
    expect(ringOf(s, 'b')).toBe('دورك! ارمي الزار')
    expect(ringOf(s, 'a')).toBeNull()
  })

  test('ties re-roll among the tied', () => {
    let s = picked()
    dice(6, 5)
    s = act(s, 'a', { type: 'orderRoll' })
    dice(1, 1)
    s = act(s, 'b', { type: 'orderRoll' })
    dice(5, 6)
    const before = s
    s = act(s, 'c', { type: 'orderRoll' })
    expect(since(before, s).at(-1)).toEqual({ k: 'orderTie', who: ['a', 'c'] })
    expect(s.phase).toBe('order')
    expect(viewOf(s, 'b').can.orderRoll).toBe(false)
    expect(refusal(s, 'b', { type: 'orderRoll' })).toContain('انتظر')
    expect(viewOf(s, 'a').can.orderRoll).toBe(true)
    dice(1, 1)
    s = act(s, 'a', { type: 'orderRoll' })
    dice(1, 2)
    s = act(s, 'c', { type: 'orderRoll' })
    expect(s.order).toEqual(['c', 'a', 'b'])
  })

  test('everyone tied for first resigning: those left roll again', () => {
    let s = picked(['a', 'b', 'c', 'd'])
    for (const [id, faces] of [['a', [6, 6]], ['b', [6, 6]], ['c', [1, 1]], ['d', [1, 2]]] as const) {
      dice(...faces)
      s = act(s, id, { type: 'orderRoll' })
    }
    expect(s.orderAmong).toEqual(['a', 'b'])
    s = act(s, 'a', { type: 'resign' })
    s = act(s, 'b', { type: 'resign' })
    expect(s.phase).toBe('order')
    expect(s.orderAmong).toEqual(['c', 'd'])
    expect(viewOf(s, 'c').can.orderRoll).toBe(true)
  })

  test('20 seconds, then rolled for them', () => {
    let s = picked()
    dice(6, 6)
    s = act(s, 'a', { type: 'orderRoll' })
    dice(1, 1, 1, 2)
    s = tick(s, s.until)
    expect(s.phase).toBe('play')
    expect(s.turn).toBe('a')
  })

  test('a quick start deals two random deeds to each', () => {
    let s = picked(IDS, { quickStart: true })
    dice(6, 5)
    s = act(s, 'a', { type: 'orderRoll' })
    dice(1, 1)
    s = act(s, 'b', { type: 'orderRoll' })
    fairDice()
    const before = s
    // The order roll draws from the fair source, and so does the deal.
    s = act(s, 'c', { type: 'orderRoll' })
    if (s.phase !== 'play') return
    const deals = since(before, s).filter((e) => e.k === 'deed')
    expect(deals).toHaveLength(6)
    for (const e of deals) expect(e).toMatchObject({ why: 'deal' })
    for (const id of IDS) expect(s.tiles.filter((t) => t?.owner === id)).toHaveLength(2)
    expect(cashOf(s, 'a')).toBe(1500)
  })

  test('computer players pick and roll by themselves, thinking after the theatre', () => {
    let s = fresh(['a'], { bots: 2 })
    expect(s.botAt).toBeGreaterThanOrEqual(T0 + 700)
    expect(s.botAt).toBeLessThanOrEqual(T0 + 1500)
    s = tick(s, s.botAt)
    expect(s.p['bot:1']?.token ?? s.p['bot:2']?.token).not.toBeNull()
    s = tick(s, s.botAt)
    s = act(s, 'a', { type: 'pick', token: TOKEN_IDS.find((t) => !s.seats.some((id) => s.p[id]?.token === t)) ?? 'fish' })
    expect(s.phase).toBe('order')
    expect(botMove(s, 'bot:1', s.now)).toEqual({ type: 'orderRoll' })
    expect(botMove(s, 'a', s.now)).toEqual({ type: 'orderRoll' })
  })
})

describe('rounds', () => {
  test('wrap at the end of the order, the worth noted, the out skipped', () => {
    let s = table(['a', 'b'])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    s = act(s, 'a', { type: 'buy' })
    s = act(s, 'a', { type: 'end' })
    expect(s.round).toBe(1)
    dice(1, 2)
    s = act(s, 'b', { type: 'roll' })
    expect(s.step).toBe('after')
    s = act(s, 'b', { type: 'end' })
    expect(s.round).toBe(2)
    expect(s.turn).toBe('a')
    expect(s.log.at(-1)?.e).toEqual({ k: 'turn', who: 'a', round: 2 })
    expect(s.p.a?.stats.worthByRound).toEqual([1500])
  })
})

describe('the time limit', () => {
  test('at the end of the current turn: timeUp, then the richest', () => {
    let s = table(['a', 'b', 'c'], { options: { limitMin: 30 }, cash: { c: 3000 } })
    expect(s.endsAt).toBe(T0 + 30 * 60_000)
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' }, s.endsAt + 1)
    expect(s.phase).toBe('play')
    s = act(s, 'a', { type: 'decline' }, s.endsAt + 2)
    s = tick(s, s.auction?.until ?? 0)
    const before = s
    s = act(s, 'a', { type: 'end' })
    expect(since(before, s).map((e) => e.k)).toEqual(['timeUp', 'over'])
    expect(s.winner).toBe('c')
    expect(s.phase).toBe('over')
    expect(monopoly.wakeAt?.(s)).toBeNull()
  })

  test('with no limit the platform\'s two hours still end it', () => {
    let s = table(['a', 'b'], { cash: { b: 2000 } })
    expect(s.endsAt).toBe(T0 + 110 * 60_000)
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    s = act(s, 'a', { type: 'decline' })
    s = tick(s, s.auction?.until ?? 0)
    s.endsAt = s.now
    s = act(s, 'a', { type: 'end' })
    expect(s.winner).toBe('b')
  })

  test('worth counts cash, deeds at price or mortgage, and buildings at cost', () => {
    const s = table(['a', 'b'], { cash: { a: 100 } })
    own(s, 'a', [1, 3], 2)
    own(s, 'a', [5], 0, true)
    expect(viewOf(s, 'a').players.find((p) => p.id === 'a')?.worth).toBe(100 + 60 + 60 + 4 * 50 + 100)
  })
})

describe('the garage', () => {
  const POT = { options: { pot: true } }

  test('does nothing without the pot rule', () => {
    const s = table(['a', 'b'])
    put(s, 'a', 17)
    dice(1, 2)
    const t = act(s, 'a', { type: 'roll' })
    expect(cashOf(t, 'a')).toBe(1500)
    expect(kinds(s, t)).toEqual(['roll', 'move', 'land'])
  })

  test('taxes pile up there by the pot rule, bail and card fines too, and the next to park takes them', () => {
    let s = table(['a', 'b'], POT)
    put(s, 'a', 1)
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' }) // income tax
    expect(s.pot).toBe(200)
    expect(s.log.at(-1)?.e).toEqual({ k: 'cash', from: 'a', to: 'pot', amount: 200, why: 'tax', tile: 4 })
    s = act(s, 'a', { type: 'end' })
    put(s, 'b', 10)
    if (s.p.b) s.p.b.jail = 0
    s = act(s, 'b', { type: 'bail', how: 'pay' })
    expect(s.pot).toBe(250)
    s.decks.chance = [12, ...s.decks.chance.filter((c) => c !== 12)]
    put(s, 'b', 4)
    dice(1, 2)
    s = act(s, 'b', { type: 'roll' }) // a 15 fine
    expect(s.pot).toBe(265)
    s = act(s, 'b', { type: 'end' })
    put(s, 'a', 17)
    dice(1, 2)
    const before = s
    s = act(s, 'a', { type: 'roll' })
    expect(s.pot).toBe(0)
    expect(cashOf(s, 'a')).toBe(1300 + 265)
    expect(since(before, s)).toContainEqual({ k: 'cash', from: 'pot', to: 'a', amount: 265, why: 'pot', tile: 20 })
  })
})

describe('an absent phone', () => {
  test('its decisions are played by the brain after five seconds; back, the phone has them again', () => {
    let s = table(['a', 'b'])
    const ctx = ctxOf(['a', 'b'], s.busyUntil + 100, ['b'])
    s = monopoly.settle(s, ctx)
    expect(s.away.a).toBe(ctx.now)
    expect(s.botAt).toBeGreaterThanOrEqual(ctx.now + AWAY_MS)
    dice(1, 2)
    s = tick(s, s.botAt, ['b'])
    expect(s.p.a?.at).toBe(3)
    // Bought or not, by the brain.
    s = tick(s, s.botAt, ['b'])
    expect(s.tiles[3]?.owner).toBe('a')
    const back = monopoly.settle(s, ctxOf(['a', 'b'], s.busyUntil, ['a', 'b']))
    expect(back.away.a).toBeUndefined()
    expect(viewOf(back, 'a').can.end).toBe(true)
    expect(back.botAt).toBe(0)
  })

  test('the brain never gives an absent player\'s deeds away', () => {
    let s = table(['a', 'b'])
    own(s, 'a', [1])
    s = act(s, 'b', { type: 'offer', to: 'a', give: { cash: 1200, tiles: [], cards: 0 }, get: { cash: 0, tiles: [1], cards: 0 } })
    s.turn = 'b'
    const gone = monopoly.settle(s, ctxOf(['a', 'b'], s.busyUntil, ['b']))
    expect(botMove(gone, 'a', gone.busyUntil + AWAY_MS)).toBeNull()
  })

  test('shows as gone; a computer player never does', () => {
    const s = table(['a'], { options: { bots: 1 } })
    const v = monopoly.view(s, ctxOf(['a'], T0, []), 'a').view
    expect(v.players.find((p) => p.id === 'a')?.connected).toBe(false)
    expect(v.players.find((p) => p.id === 'bot:1')?.connected).toBe(true)
  })

  test('someone who left mid-game is played too', () => {
    let s = table(['a', 'b', 'c'])
    s = monopoly.settle(s, ctxOf(['a', 'c'], s.busyUntil, ['a', 'c']))
    expect(s.away.b).toBeDefined()
    expect(monopoly.act(s, ctxOf(['a', 'c']), 'zz', { type: 'roll' })).toEqual({ error: 'دخلت بعد التوزيع: تفرّج هاللعبة' })
  })
})

describe('the scores', () => {
  test('place first, worth capped: the winner highest, the first out lowest, humans only', () => {
    let s = table(['a', 'b', 'c'], { options: { bots: 1 } })
    s = act(s, 'a', { type: 'resign' })
    s = act(s, 'c', { type: 'resign' })
    const mid = monopoly.scores(s)
    expect(mid.find((x) => x.player === 'a')?.score).toBe(100_000)
    expect(mid.find((x) => x.player === 'c')?.score).toBe(200_000)
    s = act(s, 'b', { type: 'resign' })
    expect(s.winner).toBe('bot:1')
    const done = monopoly.scores(s)
    expect(done.map((x) => x.player).sort()).toEqual(['a', 'b', 'c'])
    expect(done.find((x) => x.player === 'b')?.score).toBe(300_000)
  })

  test('the winner tops the table, and a fortune is capped under the next place', () => {
    const s = table(['a', 'b'], { cash: { a: 500_000 } })
    s.out = ['b']
    if (s.p.b) s.p.b.cash = 0
    s.winner = 'a'
    s.phase = 'over'
    expect(monopoly.scores(s)).toEqual([{ player: 'b', score: 100_000 }, { player: 'a', score: 299_999 }])
  })
})

describe('the wire', () => {
  test('refuses strangers, nonsense, and moves after the end', () => {
    const s = table(['a', 'b'])
    expect(refusal(s, 'a', { type: 'dance' })).toBe('حركة مو معروفة')
    expect(isRefusal(monopoly.act(s, ctxOf(['a', 'b']), 'a', null))).toBe(true)
    expect(refusal(s, 'a', { type: 'bid', amount: 5 })).toBe('ماكو مزاد')
    expect(refusal(s, 'a', { type: 'build', tile: 'x' })).toBe('هذا مو ملكك')
    const over = act(s, 'b', { type: 'resign' })
    expect(refusal(over, 'a', { type: 'roll' })).toBe('اللعبة خلصت')
    expect(viewOf(over, 'a').can.roll).toBe(false)
    expect(viewOf(over, 'a').winner).toBe('a')
    expect(viewOf(over, 'a').stats).not.toBeNull()
    expect(viewOf(s, 'a').stats).toBeNull()
  })

  test('a host\'s page can keep the state as JSON', () => {
    let s = table(['a', 'b'])
    own(s, 'b', [3])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    expect(JSON.parse(JSON.stringify(s))).toEqual(s)
  })

  test('never changes the state it is handed', () => {
    const s = table(['a', 'b'])
    own(s, 'a', [1, 3])
    const copy = structuredClone(s)
    dice(1, 2, 1, 2)
    act(s, 'a', { type: 'roll' })
    act(s, 'a', { type: 'build', tile: 1 })
    tick(s, s.until + 1)
    expect(s).toEqual(copy)
  })

  test('a move that does nothing to the clock leaves it, and the theatre stretches it only if needed', () => {
    const s = table(['a', 'b'])
    own(s, 'a', [1, 3])
    const t = act(s, 'a', { type: 'build', tile: 1 }, s.busyUntil)
    expect(t.until).toBe(s.until)
    const late = act(s, 'a', { type: 'build', tile: 1 }, s.until - 1)
    expect(late.until).toBe(late.busyUntil + 3000)
  })

  test('wakeAt is the soonest of what is waiting', () => {
    let s = table(['a', 'b'])
    expect(monopoly.wakeAt?.(s)).toBe(s.until)
    s = act(s, 'b', { type: 'offer', to: 'a', give: { cash: 1, tiles: [], cards: 0 }, get: { cash: 0, tiles: [], cards: 0 } })
    expect(monopoly.wakeAt?.(s)).toBe(Math.min(s.until, s.trades[0]?.until ?? 0))
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    s = act(s, 'a', { type: 'decline' })
    expect(monopoly.wakeAt?.(s)).toBe(s.auction?.until)
  })

  test('the log holds 80 lines, the view 40, in order, never renumbered', () => {
    let s = table(['a', 'b'])
    own(s, 'a', [1, 3])
    own(s, 'a', [6, 8, 9])
    const moves = [1, 3, 6, 8, 9]
    for (let i = 0; i < 50; i++) {
      const tile = moves[i % moves.length] ?? 1
      s = act(s, 'a', { type: 'mortgage', tile })
      s = act(s, 'a', { type: 'unmortgage', tile })
    }
    expect(s.log).toHaveLength(LOG_SIZE)
    const v = viewOf(s, 'a')
    expect(v.log).toHaveLength(VIEW_LOG)
    expect(v.log.at(-1)?.n).toBe(s.n)
    for (let i = 1; i < v.log.length; i++) expect(v.log[i]?.n).toBe((v.log[i - 1]?.n ?? 0) + 1)
  })

  describe('a full table of long ids, at its worst, fits the relay\'s frame', () => {
    const ids = Array.from({ length: 8 }, (_, i) => `4b1f${String(i)}a2e-93c7-4d7a-9e41-0f5c6a1d2b3${String(i)}`)
    const name = 'ابو عبد الرحمن ال'

    function worst(): State {
      const s = monopoly.start(ctxOf(ids), { ...DEFAULT_OPTIONS })
      s.phase = 'play'
      s.turn = ids[0] ?? null
      s.round = 300
      DEEDS.forEach((tile, i) => {
        s.tiles[tile] = { owner: ids[i % 8] ?? '', level: 0, mortgaged: i % 2 === 0 }
      })
      for (const id of ids) {
        const p = s.p[id]
        if (!p) continue
        p.cash = 123456
        p.stats.worthByRound = Array.from({ length: 300 }, (_, i) => 10_000 + i)
      }
      for (let i = 0; i < 80; i++) {
        s.log.push({ n: i + 1, e: { k: 'cash', from: ids[i % 8] ?? '', to: ids[(i + 1) % 8] ?? '', amount: 1400, why: 'rent', tile: 39 } })
      }
      return s
    }

    function frame(s: State): number {
      const { view } = monopoly.view(s, { ...ctxOf(ids), names: Object.fromEntries(ids.map((id) => [id, name])) }, ids[0] ?? '')
      const room: RoomView = {
        code: 'ABCD',
        game: 'monopoly',
        you: ids[0] ?? '',
        hostId: ids[0] ?? '',
        players: ids.map((id) => ({ id, name, connected: true })),
        stage: 'playing',
        view,
        yourTurn: 'x'.repeat(30),
        now: 1e13,
      }
      return new TextEncoder().encode(JSON.stringify({ k: 'view', room })).length
    }

    test('in play: every debt, trade and auction open at once', () => {
      const s = worst()
      s.debts = ids.slice(0, 4).map((who) => ({ who, to: ids[7] ?? '', amount: 2000, until: 1e13, why: 'rent' as const }))
      s.trades = ids.slice(1, 4).map((from, i) => ({ id: i, from, to: ids[0] ?? '', give: { cash: 1000, tiles: [1, 3, 5], cards: 1 }, get: { cash: 500, tiles: [6, 8, 9, 11], cards: 1 }, until: 1e13 }))
      s.auction = { lot: { kind: 'deed', tile: 39 }, min: 10, high: { who: ids[1] ?? '', amount: 1000 }, until: 1e13, passed: ids.slice(2, 7), bidders: ids }
      // A double's three landings, each on a deed of someone who has not asked yet.
      s.rents = [37, 39, 34].map((tile, i) => ({ tile, owner: ids[i] ?? '', payer: ids[7] ?? '', amount: 2000, holdUntil: 1e13 }))
      expect(frame(s)).toBeLessThan(15 * 1024)
    })

    test('at the end: the stats and a long game\'s chart', () => {
      const s = worst()
      s.phase = 'over'
      s.winner = ids[0] ?? null
      s.out = ids.slice(1)
      expect(frame(s)).toBeLessThan(15 * 1024)
    })
  })

  test('the money a phone is told about is the money there is: the rent ring waits on the owner only', () => {
    let s = table(['a', 'b', 'c'])
    own(s, 'b', [3])
    dice(1, 2)
    s = act(s, 'a', { type: 'roll' })
    expect(ringOf(s, 'c')).toBeNull()
    expect(ringOf(s, 'a')).toBeNull()
    expect(viewOf(s, 'c').rents[0]?.owner).toBe('b')
  })
})

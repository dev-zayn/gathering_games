import type { MonoEvent, TradeSide } from '@shared/protocol'
import { THEATRE } from '@shared/timing'
import { cashRegister, fanfare, paperSlap, swish, whoosh } from '@/lib/sound'
import { haptic } from '@/lib/miniapp'
import { WORDS } from '../data/words'
import { nameOf, tokenOf } from '../lib/people'
import { moneyFlights, type Flight } from '../lib/flight-plan'
import { purseBox, screenSize, type Point } from '../lib/places'
import { Flights } from '../moments/Flights'
import { TradeShake } from '../moments/TradeShake'
import { Word } from '../moments/Word'
import type { Run } from '../run'

type Sent = Extract<MonoEvent, { k: 'tradeSent' }>
type Done = Extract<MonoEvent, { k: 'tradeDone' }>
type No = Extract<MonoEvent, { k: 'tradeNo' }>

/** A paper folded and sent across. */
export async function tradeSentScript(run: Run, e: Sent): Promise<void> {
  run.land()
  swish()
  run.show('big', Flights, { items: [{ art: 'paper', from: purseBox(e.from), to: purseBox(e.to), delay: 0, ms: run.t(THEATRE.tradeSent), lift: 40, spin: 40, s0: 0.8, s1: 0.5 }] }, THEATRE.tradeSent)
  await run.wait(THEATRE.tradeSent)
}

/** It came to nothing: a small word on the sender's purse. */
export async function tradeNoScript(run: Run, e: No): Promise<void> {
  run.land()
  const box = purseBox(e.from)
  run.show('big', Word, { x: box.x, y: box.y + 34, ms: run.t(800), tone: 'crimson', size: 'text-18', rise: 12, children: WORDS.dealOff }, 800)
  await run.wait(THEATRE.tradeNo)
}

/** One side's deeds and notes crossing from one avatar to the other, inside the window. */
function crossing(side: TradeSide, from: Point, to: Point, delay: number, flightMs: number): Flight[] {
  const papers = side.tiles.map((tile, i): Flight => ({ art: 'deed', tile, from, to, delay: delay + i * 100, ms: flightMs, lift: 90 + i * 16, spin: i % 2 ? 12 : -12, s0: 0.5, s1: 0.5 }))
  const keys = Array.from({ length: side.cards }, (_, i): Flight => ({ art: 'key', from, to, delay: delay + 40 + i * 90, ms: flightMs, lift: 60, spin: 160, s0: 0.9, s1: 0.7 }))
  const money = side.cash > 0 ? moneyFlights(side.cash, from, to, flightMs, 260).map((f) => ({ ...f, lift: f.lift + 40, delay: f.delay + delay })) : []
  return [...papers, ...keys, ...money]
}

/** Two avatars, what each gives crossing the other's way, then the handshake: «تمت الصفقة!». */
export async function tradeDoneScript(run: Run, e: Done): Promise<void> {
  const beats = { cross: 220, shake: 1140, ms: THEATRE.tradeDone }
  const { w, h } = screenSize()
  const y = h * 0.42
  const x = { a: 58, b: w - 58, mid: w / 2 }
  const a: Point = { x: x.a, y: y - 8 }
  const b: Point = { x: x.b, y: y - 8 }
  const flights = [...crossing(e.give, a, b, beats.cross, 520), ...crossing(e.get, b, a, beats.cross + 80, 520)].map((f) => ({ ...f, delay: run.t(f.delay), ms: run.t(f.ms) }))
  run.show(
    'big',
    TradeShake,
    {
      a: { token: tokenOf(run.view, e.from), name: nameOf(run.view, e.from) },
      b: { token: tokenOf(run.view, e.to), name: nameOf(run.view, e.to) },
      flights,
      shake: run.t(beats.shake),
      ms: run.t(beats.ms),
      x,
      y,
    },
    beats.ms,
    { skippable: true },
  )
  run.cue(beats.cross, whoosh)
  run.cue(beats.cross + 100, paperSlap)
  run.cue(beats.cross + 520, cashRegister)
  await run.wait(beats.shake)
  run.land()
  fanfare()
  if (e.from === run.me || e.to === run.me) haptic('long')
  await run.wait(beats.ms - beats.shake)
}

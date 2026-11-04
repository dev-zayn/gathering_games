import { BANK, POT, type MonoEvent } from '@shared/protocol'
import { THEATRE, eventMs } from '@shared/timing'
import { GO } from '@shared/data/board'
import { haptic } from '@/lib/miniapp'
import { cashRegister, clink, paperSlap, thud, whoosh } from '@/lib/sound'
import { stage } from '../../stage/controls'
import { signed } from '../data/words'
import { lastDeck } from '../lib/deck-memory'
import { fountain, moneyFlights, type Flight } from '../lib/flight-plan'
import { bump, partyBox, tileBox, type Box } from '../lib/places'
import { Flights } from '../moments/Flights'
import { Word } from '../moments/Word'
import type { Run } from '../run'

type Cash = Extract<MonoEvent, { k: 'cash' }>

const FLIGHT = 400
const SPREAD = 150
const LANDS = FLIGHT + SPREAD

const fxKey = (party: string) => (party === BANK ? 'bank' : `purse:${party}`)

/** The figure rising off a purse: below it, because the rail is at the top of the screen. */
function figure(run: Run, party: string, box: Box, amount: number, delay: number) {
  if (party === BANK || party === POT) return
  const gain = amount > 0
  run.show('big', Word, { x: box.x, y: box.y + box.h / 2 + 22, ms: run.t(980), delay: run.t(delay), tone: gain ? 'jade' : 'crimson', size: 'text-24', rise: 14, ltr: true, children: signed(amount) }, 980 + delay)
}

function flightsFor(e: Cash, from: Box, to: Box): Flight[] {
  switch (e.why) {
    case 'rent':
      return [{ art: 'bag', from, to, delay: 0, ms: LANDS - 30, lift: 90, spin: 300, s0: 0.82, s1: 0.5 }]
    case 'tax':
      return [
        { art: 'tax', from, to, delay: 0, ms: LANDS, lift: 40, spin: -14, s0: 1, s1: 0.5 },
        ...moneyFlights(Math.min(e.amount, 60), from, to, FLIGHT, SPREAD),
      ]
    case 'go':
      return fountain(tileBox(GO), to, 12, FLIGHT, SPREAD)
    default:
      return moneyFlights(e.amount, from, to, FLIGHT, SPREAD)
  }
}

function landingSound(e: Cash) {
  if (e.why === 'rent') {
    thud()
    haptic('medium')
    return
  }
  if (e.amount >= 150) {
    cashRegister()
    return
  }
  clink()
  if (e.amount >= 40) clink(0.06)
  if (e.amount >= 80) clink(0.12)
}

/** Money crossing the table: coins or notes by the amount, a thrown bag for rent, a paper for tax, a fountain for the salary. */
export async function cashScript(run: Run, e: Cash): Promise<void> {
  const deck = e.why === 'card' ? lastDeck() : null
  const from = partyBox(e.from, deck)
  const to = partyBox(e.to, deck)
  // Bookkeeping: a figure and a clink, or a street of houses would keep everyone waiting.
  if (eventMs(e) === THEATRE.cashQuick) {
    const mine = e.from === BANK || e.from === POT ? e.to : e.from
    const box = mine === e.from ? from : to
    figure(run, mine, box, mine === e.from ? -e.amount : e.amount, 0)
    bump(fxKey(mine))
    clink()
    run.land()
    await run.wait(THEATRE.cashQuick)
    return
  }
  const big = e.amount >= 200
  if (e.why === 'rent' || big) whoosh()
  if (e.why === 'tax') paperSlap()
  if (e.why === 'go') stage.pulse(GO, undefined, run.t(THEATRE.cash))
  figure(run, e.from, from, -e.amount, 0)
  bump(fxKey(e.from))
  run.show('big', Flights, { items: flightsFor(e, from, to).map((f) => ({ ...f, delay: run.t(f.delay), ms: run.t(f.ms) })) }, LANDS + 60)
  await run.wait(LANDS - 40)
  landingSound(e)
  run.land()
  bump(fxKey(e.to), e.amount >= 200)
  figure(run, e.to, to, e.amount, 0)
  await run.wait(THEATRE.cash - (LANDS - 40))
}

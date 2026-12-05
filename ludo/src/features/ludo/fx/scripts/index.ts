import { HOME, LAST_TRACK, PLACE_NAMES } from '@shared/ludo'
import type { LudoEvent } from '@shared/protocol'
import { THEATRE } from '@shared/timing'
import { haptic } from '@/lib/miniapp'
import * as sfx from '@/lib/sound'
import { passed, seatName } from '../../lib/seats'
import { dieStore } from '../die-store'
import { Banner } from '../moments/Banner'
import { Word } from '../moments/Word'
import type { Run } from '../run'
import { shownStore } from '../shown-store'

type Of<K extends LudoEvent['k']> = Extract<LudoEvent, { k: K }>
type Script = (r: Run) => Promise<void>

/** The die's tumble: this many faces, this long each. */
const TUMBLES = 6
const TUMBLE_MS = 95

const seatOf = (r: Run, seat: number) => r.view.seats[seat]
/** A seat played on this phone. */
const ours = (r: Run, seat: number) => r.view.mine.includes(seat)
/** «You» only when one person plays on this phone. */
const yours = (r: Run, seat: number) => ours(r, seat) && !passed(r.view)
const colourOf = (r: Run, seat: number) => seatOf(r, seat)?.colour ?? 0

/** A pawn of a seat stands somewhere else, ahead of the event's landing. */
function put(seat: number, pawn: number, p: number) {
  const pawns = shownStore.get().pawns.map((ps) => [...ps])
  const row = pawns[seat]
  if (row) row[pawn] = p
  shownStore.patch({ pawns })
}

async function start(r: Run) {
  sfx.pour()
  r.show('world', Word, { text: 'هيا نلعب!', tone: 'brass' }, 1300)
  await r.wait(THEATRE.start - 200)
}

/** The die tumbles on the seat's plate and lands; a six says so. */
async function roll(r: Run) {
  const e = r.e as Of<'roll'>
  if (!r.skipped) sfx.rattle()
  let face = e.value
  for (let i = 0; i < TUMBLES; i++) {
    face = ((face + 1 + Math.floor(Math.random() * 4)) % 6) + 1
    dieStore.set({ seat: e.seat, face })
    await r.wait(TUMBLE_MS)
  }
  dieStore.set(null)
  const dice = [...shownStore.get().dice]
  dice[e.seat] = e.value
  shownStore.patch({ dice, turn: e.seat })
  if (ours(r, e.seat)) haptic('short')
  if (e.value === 6) {
    sfx.six()
    r.show('world', Word, { text: e.sixes === 2 ? 'ستة مرة ثانية!' : e.sixes >= 3 ? 'ثلاث ستات!' : 'ستة!', tone: colourOf(r, e.seat) }, 1000)
  }
  await r.wait(THEATRE.roll - TUMBLES * TUMBLE_MS)
}

/** The pawn hops square by square (out of the yard in one step); whoever it lands on goes home. */
async function move(r: Run) {
  const e = r.e as Of<'move'>
  const m = e.move
  await r.wait(THEATRE.move / 2)
  if (m.from < 0) {
    sfx.enter()
    put(e.seat, m.pawn, m.to)
    await r.wait(THEATRE.enter)
  } else {
    for (let p = m.from + 1; p <= m.to; p++) {
      if (!r.skipped) sfx.hop()
      put(e.seat, m.pawn, p)
      await r.wait(THEATRE.hop)
    }
  }
  if (m.captured.length > 0) {
    sfx.capture()
    const victim = m.captured[0]?.seat ?? 0
    haptic(ours(r, victim) ? 'long' : 'medium')
    for (const c of m.captured) put(c.seat, c.pawn, -1)
    const text = yours(r, e.seat) ? 'ضربة!' : yours(r, victim) ? 'عاد حجرك إلى القاعدة' : `${seatName(seatOf(r, e.seat))} ضرب ${seatName(seatOf(r, victim))}`
    r.show('world', Word, { text, tone: colourOf(r, e.seat) }, 1300)
    await r.wait(THEATRE.capture + (m.captured.length - 1) * 200)
  }
  if (m.to >= HOME) {
    sfx.home()
    r.show('world', Word, { text: 'وصل البيت!', tone: colourOf(r, e.seat) }, 1100)
    await r.wait(THEATRE.home)
  } else if (m.from <= LAST_TRACK && m.to > LAST_TRACK) await r.wait(120)
  await r.wait(THEATRE.move / 2)
}

async function pass(r: Run) {
  const e = r.e as Of<'pass'>
  sfx.shrug()
  r.show('world', Word, { text: e.why === 'sixes' ? 'ثلاث ستات: يذهب الدور' : 'لا حركة', tone: e.why === 'sixes' ? colourOf(r, e.seat) : 'white' }, 1100)
  await r.wait(THEATRE.pass)
}

async function turn(r: Run) {
  const e = r.e as Of<'turn'>
  // The plates' glow moves with the word, not after it.
  shownStore.patch({ turn: e.seat, step: 'roll' })
  if (ours(r, e.seat)) {
    sfx.bell()
    r.show('world', Word, { text: passed(r.view) ? `دور ${seatName(seatOf(r, e.seat))}` : 'دورك!', tone: colourOf(r, e.seat) }, 1000)
  }
  await r.wait(THEATRE.turn)
}

async function done(r: Run) {
  const e = r.e as Of<'done'>
  sfx.tune('done')
  haptic('long')
  const title = yours(r, e.seat) ? 'وصلت أحجارك كلها!' : `${seatName(seatOf(r, e.seat))} أوصل أحجاره!`
  r.show('big', Banner, { title, line: `المركز ${PLACE_NAMES[e.place - 1] ?? ''}`, tone: 'green' }, 1800, { skippable: true })
  await r.wait(THEATRE.done - 100)
}

async function out(r: Run) {
  const e = r.e as Of<'out'>
  sfx.shrug()
  r.show('world', Word, { text: `${seatName(seatOf(r, e.seat))} غادر اللعبة`, tone: 'white' }, 1100)
  await r.wait(THEATRE.out)
}

async function over(r: Run) {
  const e = r.e as Of<'over'>
  const winner = e.places[0] ?? 0
  const won = yours(r, winner)
  const lost = !won && !passed(r.view) && r.view.you !== null
  window.setTimeout(() => {
    sfx.tune(lost ? 'lose' : 'win')
  }, 200)
  haptic('long')
  const title = won ? 'فزت!' : `فاز ${seatName(seatOf(r, winner))}!`
  r.show('big', Banner, { title, line: 'أول من أوصل أحجاره الأربعة', tone: lost ? 'red' : 'brass' }, 2700, { skippable: true })
  await r.wait(THEATRE.over - 100)
}

const SCRIPTS: Record<LudoEvent['k'], Script> = { start, roll, move, pass, turn, done, out, over }

/** The script that plays an event. */
export const scriptFor = (e: LudoEvent): Script => SCRIPTS[e.k]

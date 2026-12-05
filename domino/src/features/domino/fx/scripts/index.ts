import { EMPTY_CHAIN, TEAM_NAMES } from '@shared/domino'
import type { DominoEvent } from '@shared/protocol'
import { THEATRE } from '@shared/timing'
import { haptic } from '@/lib/miniapp'
import * as sfx from '@/lib/sound'
import { homeSeat, passed, seatName, toneOf } from '../../lib/seats'
import { handoverStore } from '../handover-store'
import { landingStore } from '../landing-store'
import { Banner } from '../moments/Banner'
import { Word, type WordTone } from '../moments/Word'
import { pickStore } from '../pick-store'
import type { Run } from '../run'
import { shownStore } from '../shown-store'

type Of<K extends DominoEvent['k']> = Extract<DominoEvent, { k: K }>
type Script = (r: Run) => Promise<void>

const seatOf = (r: Run, seat: number) => r.view.seats[seat]
/** A seat played on this phone. */
const ours = (r: Run, seat: number) => r.view.mine.includes(seat)
/** «You» only when one person plays on this phone. */
const yours = (r: Run, seat: number) => ours(r, seat) && !passed(r.view)
const toneFor = (r: Run, seat: number): WordTone => (toneOf(r.view, seat) % 4) as WordTone
/** This phone's side: its seat, and its partner in a game of teams. */
const onOurSide = (r: Run, seat: number) => {
  const home = homeSeat(r.view)
  const team = r.view.seats[home]?.team ?? null
  return seat === home || (team !== null && r.view.seats[seat]?.team === team)
}

async function start(r: Run) {
  sfx.shuffle()
  r.show('world', Word, { text: 'لنلعب!', tone: 'brass' }, 1100)
  await r.wait(THEATRE.start - 100)
}

/** The tiles washed and dealt: each hand fills a tile at a time, this phone's face up. */
async function deal(r: Run) {
  const e = r.e as Of<'deal'>
  pickStore.set(null)
  handoverStore.set(null)
  sfx.shuffle()
  const most = Math.max(1, ...e.counts)
  const s = shownStore.get()
  shownStore.patch({
    phase: 'play',
    round: e.round,
    chain: EMPTY_CHAIN,
    result: null,
    lead: null,
    knocks: s.knocks.map(() => false),
    counts: e.counts.map(() => 0),
    hands: e.hands.map((h) => (h ? [] : null)),
    boneyard: e.boneyard + e.counts.reduce((a, b) => a + b, 0),
  })
  r.show('world', Word, { text: `الجولة ${String(e.round)}`, tone: 'brass' }, 1200)
  await r.wait(320)
  const step = (THEATRE.deal - 520) / most
  for (let i = 1; i <= most; i++) {
    const dealt = e.counts.map((c) => Math.min(c, i))
    shownStore.patch({
      counts: dealt,
      hands: e.hands.map((h) => (h ? h.slice(0, i) : null)),
      boneyard: e.boneyard + e.counts.reduce((sum, c, k) => sum + c - (dealt[k] ?? 0), 0),
    })
    await r.wait(step)
  }
  r.land()
  await r.wait(200)
}

async function turn(r: Run) {
  const e = r.e as Of<'turn'>
  pickStore.set(null)
  r.land()
  // On one phone there is no turn alert: the table says it. In a room the alert does.
  if (ours(r, e.seat) && r.view.options.onePhone) {
    sfx.bell()
    r.show('world', Word, { text: passed(r.view) ? `دور ${seatName(seatOf(r, e.seat))}` : 'دورك!', tone: toneFor(r, e.seat) }, 900)
  }
  await r.wait(THEATRE.turn)
}

/** The tile flies from its thrower onto the chain and lands with a clack. */
async function play(r: Run) {
  const e = r.e as Of<'play'>
  const c = shownStore.get().chain
  const key = e.first ? 'F' : e.end === 'left' ? `L${String(c.left.length)}` : `R${String(c.right.length)}`
  landingStore.set({ key, fromBelow: e.seat === homeSeat(r.view) })
  r.land()
  const double = e.tile[0] === e.tile[1]
  await r.wait(260)
  sfx.clack(double)
  if (ours(r, e.seat)) haptic(double ? 'medium' : 'short')
  await r.wait(THEATRE.play - 260 + (double ? THEATRE.double : 0))
  landingStore.set(null)
}

async function draw(r: Run) {
  const e = r.e as Of<'draw'>
  sfx.slide()
  r.land()
  if (ours(r, e.seat)) haptic('short')
  await r.wait(THEATRE.draw)
}

/** «دق»: two knocks, the word over the table, the badge on its plate. */
async function pass(r: Run) {
  const e = r.e as Of<'pass'>
  sfx.knock()
  if (ours(r, e.seat)) haptic('medium')
  r.land()
  r.show('world', Word, { text: yours(r, e.seat) ? 'دق! لا حجر يركب' : `${seatName(seatOf(r, e.seat))}: دق!`, tone: toneFor(r, e.seat) }, 1100)
  await r.wait(THEATRE.pass)
}

/** The round's end: «دومينو!» or «مقفولة!», who takes how much; the hands are turned up after it. */
async function round(r: Run) {
  const e = r.e as Of<'round'>
  const res = e.result
  const w = res.winner
  const many = passed(r.view)
  const teams = r.view.seats.some((s) => s.team !== null)
  const ourWin = w !== null && !many && r.view.you !== null && onOurSide(r, w)
  const ourLoss = w !== null && !many && r.view.you !== null && !onOurSide(r, w)
  window.setTimeout(() => {
    sfx.chalk()
  }, 900)
  if (ourWin) sfx.tune('done')
  haptic('long')
  const title = res.blocked ? 'مقفولة!' : yours(r, w ?? -1) ? 'دومينو!' : `${seatName(seatOf(r, w ?? 0))}: دومينو!`
  const points = `${String(res.points)} نقطة`
  const line =
    w === null
      ? 'تعادل في الأحجار: لا نقاط لأحد'
      : teams
        ? `${ourWin ? 'فريقك' : (TEAM_NAMES[r.view.seats[w]?.team ?? 0] ?? '')} يكسب ${points}`
        : yours(r, w)
          ? `تكسب ${points}`
          : `${seatName(seatOf(r, w))} يكسب ${points}`
  r.show('big', Banner, { title, line, tone: ourWin ? 'green' : ourLoss ? 'red' : 'brass' }, 2600, { skippable: true })
  await r.wait(1300)
  r.land()
  await r.wait(THEATRE.round - 1400)
}

async function over(r: Run) {
  const e = r.e as Of<'over'>
  const winner = e.places[0] ?? 0
  const many = passed(r.view)
  const teams = r.view.seats.some((s) => s.team !== null)
  const won = !many && r.view.you !== null && onOurSide(r, winner)
  const lost = !won && !many && r.view.you !== null
  window.setTimeout(() => {
    sfx.tune(lost ? 'lose' : 'win')
  }, 200)
  haptic('long')
  const name = teams ? (TEAM_NAMES[r.view.seats[winner]?.team ?? 0] ?? '') : seatName(seatOf(r, winner))
  const title = won ? (teams ? 'فاز فريقك!' : 'فزت!') : `فاز ${name}!`
  const target = r.view.options.rules.target
  r.show('big', Banner, { title, line: target === 0 ? 'انتهت الجولة' : `أول من بلغ ${String(target)} نقطة`, tone: lost ? 'red' : 'brass' }, 2700, { skippable: true })
  await r.wait(THEATRE.over - 100)
}

const SCRIPTS: Record<DominoEvent['k'], Script> = { start, deal, turn, play, draw, pass, round, over }

/** The script that plays an event. */
export const scriptFor = (e: DominoEvent): Script => SCRIPTS[e.k]

import { HOTEL_LEVEL } from '@shared/data/board'
import { BANK, type MonoEvent } from '@shared/protocol'
import { THEATRE, eventMs } from '@shared/timing'
import { haptic } from '@/lib/miniapp'
import { fanfare, hammerChime, hammerDown, paperSlap, stamp, whoosh } from '@/lib/sound'
import { stage } from '../../stage/controls'
import { WORDS, shrugWord } from '../data/words'
import { nameOf } from '../lib/people'
import { bankBox, bump, purseBox, tileBox } from '../lib/places'
import { BuiltTap } from '../moments/BuiltTap'
import { DeedStamped } from '../moments/DeedStamped'
import { Flights } from '../moments/Flights'
import { MortgageSlap } from '../moments/MortgageSlap'
import { Poster } from '../moments/Poster'
import { Word } from '../moments/Word'
import type { Run } from '../run'
import { cameraHome, jolt } from './kit'

type Bought = Extract<MonoEvent, { k: 'bought' }>
type Declined = Extract<MonoEvent, { k: 'declined' }>
type Deed = Extract<MonoEvent, { k: 'deed' }>
type Level = Extract<MonoEvent, { k: 'level' }>
type Mortgaged = Extract<MonoEvent, { k: 'mortgaged' }>

/** Flies off the tile, turns to you, the rubber comes down, off to the purse. */
export async function boughtScript(run: Run, e: Bought): Promise<void> {
  const beats = { arrive: 330, hit: 620, leave: 1120, ms: THEATRE.bought }
  const from = tileBox(e.tile)
  const to = purseBox(e.who)
  whoosh()
  run.show('big', DeedStamped, { tile: e.tile, from, to, arrive: run.t(beats.arrive), hit: run.t(beats.hit), leave: run.t(beats.leave), ms: run.t(beats.ms) }, beats.ms + 30)
  await run.wait(beats.hit)
  stamp()
  jolt()
  haptic(e.who === run.me ? 'long' : 'medium')
  run.land()
  stage.pulse(e.tile)
  await run.wait(beats.leave - beats.hit)
  whoosh()
  await run.wait(beats.ms - beats.leave - 60)
  bump(`purse:${e.who}`)
  cameraHome()
  await run.wait(60)
}

/** Not buying: a small word over the space. */
export async function declinedScript(run: Run, e: Declined): Promise<void> {
  const box = tileBox(e.tile)
  run.land()
  run.show('world', Word, { x: box.x, y: box.y - 30, ms: run.t(900), tone: 'paper', size: 'text-18', tilt: -4, slip: true, children: shrugWord(e.who === run.me, nameOf(run.view, e.who)) }, 900)
  await run.wait(THEATRE.declined)
}

/** A deed changing hands outside a purchase: small. */
export async function deedScript(run: Run, e: Deed): Promise<void> {
  const from = tileBox(e.tile)
  const to = e.to === null ? bankBox() : purseBox(e.to)
  run.show('big', Flights, { items: [{ art: 'deed', tile: e.tile, from, to, delay: 0, ms: run.t(THEATRE.deed - 30), lift: 40, spin: 10, s0: 0.45, s1: 0.2 }] }, THEATRE.deed)
  paperSlap()
  await run.wait(THEATRE.deed - 50)
  run.land()
  bump(e.to === null ? BANK : `purse:${e.to}`)
  await run.wait(50)
}

/** The house dropping on the street is the board's; here a hammer taps, and a chime. */
export async function levelScript(run: Run, e: Level): Promise<void> {
  run.land()
  const up = e.level > e.was
  const hotel = e.level === HOTEL_LEVEL && up
  const box = tileBox(e.tile)
  const budget = eventMs(e)
  stage.pulse(e.tile, undefined, run.t(budget))
  if (up) {
    run.show('world', BuiltTap, { x: box.x, y: box.y, ms: run.t(Math.max(budget, 700)), big: hotel }, Math.max(budget, 700))
    hammerChime(hotel)
    if (hotel) {
      run.cue(320, () => {
        fanfare(true)
        haptic('medium')
      })
      const x = Math.max(70, Math.min(window.innerWidth - 70, box.x))
      run.show('big', Poster, { x, y: Math.max(120, box.y - 70), ms: run.t(1100), delay: run.t(260), plate: 'gold', size: 'text-32', children: WORDS.hotel }, 1360)
    }
  } else {
    hammerDown()
    run.show('world', Word, { x: box.x, y: box.y - 40, ms: run.t(900), tone: 'paper', size: 'text-18', slip: true, children: WORDS.houseSold }, 900)
  }
  await run.wait(budget)
}

/** A slip slapped on the space and stamped «مرهون»; lifting it: the slip goes up. */
export async function mortgagedScript(run: Run, e: Mortgaged): Promise<void> {
  const box = tileBox(e.tile)
  paperSlap()
  run.show('world', MortgageSlap, { tile: e.tile, x: box.x, y: box.y - 20, on: e.on, ms: run.t(1000) }, 1000)
  await run.wait(160)
  run.land()
  stamp()
  await run.wait(THEATRE.mortgaged - 160)
}


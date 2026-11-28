import type { Dice, MonoEvent } from '@shared/protocol'
import { THEATRE } from '@shared/timing'
import { haptic } from '@/lib/miniapp'
import { clank, diceLand, diceRattle } from '@/lib/sound'
import { diceFist } from '../dice-store'
import { WORDS } from '../data/words'
import { nameOf, tokenOf } from '../lib/people'
import { CONTACTS } from '../lib/dice-path'
import { screenSize, type Point } from '../lib/places'
import { landing } from '../lib/dice-landing'
import { Dice3D } from '../moments/Dice3D'
import { DiceTotal } from '../moments/DiceTotal'
import { JailDice } from '../moments/JailDice'
import { OrderTag } from '../moments/OrderTag'
import { Poster } from '../moments/Poster'
import { Ring } from '../moments/Ring'
import type { Run } from '../run'
import { jolt } from './kit'

type Roll = Extract<MonoEvent, { k: 'roll' }>
type OrderRoll = Extract<MonoEvent, { k: 'orderRoll' }>
type JailTry = Extract<MonoEvent, { k: 'jailTry' }>

const THROW = 1080
/** The dice lie there this long after they stop, their sum under them, while the token sets off. */
const LINGER = 1100
/** The sum's plate, this far under where the dice land. */
const TOTAL_BELOW = 78

/** The throw's knocks on the table, each softer. */
function knocks(run: Run, ms: number) {
  run.cue(CONTACTS[0] * ms, () => {
    diceLand(1)
    haptic('short')
  })
  run.cue(CONTACTS[1] * ms, () => {
    diceLand(0.6)
  })
  run.cue(CONTACTS[2] * ms, () => {
    diceLand(0.3)
  })
}

function throwDice(run: Run, dice: Dice, cracked: boolean, total?: { doubles: boolean }): Point {
  const { w, h } = screenSize()
  const held = diceFist.take()
  const under = { x: w / 2 + 40, y: h + 70 }
  const start: readonly [Point, Point] = held ? landing(held, 22) : [{ x: under.x - 40, y: under.y }, { x: under.x + 30, y: under.y + 20 }]
  const at = { x: w / 2, y: h * 0.52 }
  diceRattle()
  run.show('world', Dice3D, { dice, from: start, to: landing(at, 46), ms: run.t(THROW), lingerMs: run.t(LINGER), cracked }, THROW + LINGER)
  if (total) {
    const props = { dice, x: at.x, y: at.y + TOTAL_BELOW, ms: run.t(THROW + LINGER), showAt: run.t(CONTACTS[2] * THROW), doubles: total.doubles }
    run.show('world', DiceTotal, props, THROW + LINGER)
  }
  knocks(run, THROW)
  return at
}

export async function rollScript(run: Run, e: Roll): Promise<void> {
  const third = e.doubles && e.streak >= 3
  const at = throwDice(run, e.dice, third, { doubles: e.doubles })
  await run.wait(CONTACTS[2] * THROW)
  if (e.doubles) {
    // Over the dice: the sum's plate is under them.
    const wordAt = { x: at.x, y: at.y - 104 }
    run.show('big', Ring, { x: at.x, y: at.y, size: 120, color: third ? 'var(--color-crimson-lit)' : 'var(--color-gold-lit)', ms: run.t(460), to: 2.4 }, 480)
    if (third) {
      run.show('big', Poster, { ...wordAt, ms: run.t(1050), plate: 'crimson', size: 'text-48', children: WORDS.thirdDouble }, 1060)
      run.cue(120, () => {
        clank()
        jolt(true)
        haptic('long')
      })
    } else {
      run.show('big', Poster, { ...wordAt, ms: run.t(1050), plate: 'gold', size: 'text-48', children: WORDS.doubles }, 1060)
      run.cue(40, () => {
        haptic('medium')
      })
    }
  }
  run.land()
  await run.wait(THEATRE.roll - CONTACTS[2] * THROW)
}

export async function orderRollScript(run: Run, e: OrderRoll): Promise<void> {
  const at = throwDice(run, e.dice, false)
  run.show('world', OrderTag, { token: tokenOf(run.view, e.who), name: nameOf(run.view, e.who), total: e.dice[0] + e.dice[1], x: at.x, y: at.y + 92, ms: run.t(THROW + LINGER), showAt: run.t(THROW * 0.8) }, THROW + LINGER)
  await run.wait(THROW)
  run.land()
  await run.wait(THEATRE.orderRoll - THROW)
}

export async function jailTryScript(run: Run, e: JailTry): Promise<void> {
  const ms = 900
  const linger = 700
  diceRattle()
  run.show('big', JailDice, { dice: e.dice, ms: run.t(ms), lingerMs: run.t(linger) }, ms + linger)
  const { w, h } = screenSize()
  // Under the cell's window (JailDice: h-40 round the middle).
  run.show('big', DiceTotal, { dice: e.dice, x: w / 2, y: h * 0.5 + 110, ms: run.t(ms + linger), showAt: run.t(CONTACTS[2] * ms), doubles: e.ok }, ms + linger)
  knocks(run, ms)
  await run.wait(ms)
  run.land()
  if (e.ok) {
    run.show('big', Poster, { x: w / 2, y: h * 0.32, ms: run.t(800), plate: 'gold', size: 'text-48', children: WORDS.doubles }, 800)
    haptic('medium')
  } else {
    clank()
    jolt()
    run.show('big', Poster, { x: w / 2, y: h * 0.32, ms: run.t(800), plate: 'crimson', size: 'text-40', children: WORDS.stillIn }, 800)
  }
  await run.wait(THEATRE.jailTry - ms)
}

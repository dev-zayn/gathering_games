import { GROUP_TILES, GROUPS } from '@shared/data/board'
import type { MonoEvent } from '@shared/protocol'
import { THEATRE } from '@shared/timing'
import { haptic } from '@/lib/miniapp'
import { clank, clink, clockChime, fanfare, oudRiff, sadTrombone, stamp, thud } from '@/lib/sound'
import { stage } from '../../stage/controls'
import { debtWho, monopolyWord } from '../data/words'
import { nameOf, tokenOf, colorOf } from '../lib/people'
import { rain, spray } from '../lib/flight-plan'
import { screenSize } from '../lib/places'
import { BankruptFall } from '../moments/BankruptFall'
import { DebtRibbon } from '../moments/DebtRibbon'
import { MonopolyCrowned } from '../moments/MonopolyCrowned'
import { TimeUpClock } from '../moments/TimeUpClock'
import { WinnerRise } from '../moments/WinnerRise'
import type { Run } from '../run'
import { cameraHome, jolt } from './kit'

type Monopoly = Extract<MonoEvent, { k: 'monopoly' }>
type Debt = Extract<MonoEvent, { k: 'debt' }>
type Bankrupt = Extract<MonoEvent, { k: 'bankrupt' }>
type Over = Extract<MonoEvent, { k: 'over' }>

/** A whole colour in one hand: the board lights in it, fireworks, the deeds fanned, an oud in hijaz. */
export async function monopolyScript(run: Run, e: Monopoly): Promise<void> {
  run.land()
  const g = GROUPS[e.group]
  const mine = e.who === run.me
  cameraHome(run.t(400))
  stage.glow(GROUP_TILES[e.group], g.color, run.t(THEATRE.monopoly))
  oudRiff('monopoly')
  haptic(mine ? 'long' : 'short')
  run.show('big', MonopolyCrowned, { group: e.group, word: monopolyWord(mine, nameOf(run.view, e.who), g.name), token: tokenOf(run.view, e.who), ms: run.t(THEATRE.monopoly) }, THEATRE.monopoly, { skippable: true })
  run.cue(1500, () => {
    fanfare()
  })
  await run.wait(THEATRE.monopoly)
}

/** Owing more than they hold: a red ribbon whips across. */
export async function debtScript(run: Run, e: Debt): Promise<void> {
  run.land()
  clank()
  run.cue(170, () => {
    stamp()
    jolt()
    if (e.who === run.me) haptic('long')
  })
  run.show('big', DebtRibbon, { amount: e.amount, whose: debtWho(e.who === run.me, nameOf(run.view, e.who)), ms: run.t(THEATRE.debt + 300) }, THEATRE.debt + 300)
  await run.wait(THEATRE.debt)
}

/** Lights down; the token breaks into coins that fall; «مفلس» over the name; a slow sad sting. */
export async function bankruptScript(run: Run, e: Bankrupt): Promise<void> {
  const beats = { shatter: 950, stamp: 1500, ms: THEATRE.bankrupt }
  const { w, h } = screenSize()
  const mine = e.who === run.me
  cameraHome(run.t(500))
  run.show(
    'big',
    BankruptFall,
    {
      token: tokenOf(run.view, e.who),
      name: nameOf(run.view, e.who),
      drops: rain(14, w, ['coin'], 200, 1250, { x: w / 2, r: 110 }).map((d) => ({ ...d, delay: run.t(beats.shatter + 120 + d.delay), ms: run.t(d.ms) })),
      burst: spray({ x: w / 2, y: h * 0.42 }, 12, run.t(620)).map((f) => ({ ...f, to: { x: f.to.x + (f.to.x - w / 2) * 1.2, y: f.to.y + 60 }, lift: f.lift * 1.3, s0: 1, s1: 0.9, delay: run.t(beats.shatter) + f.delay })),
      shatter: run.t(beats.shatter),
      stampAt: run.t(beats.stamp),
      ms: run.t(beats.ms),
    },
    beats.ms,
    { skippable: true },
  )
  oudRiff('lose')
  await run.wait(beats.shatter)
  thud()
  for (let i = 0; i < 6; i++) clink(i * 0.07)
  if (mine) haptic('long')
  await run.wait(beats.stamp - beats.shatter)
  stamp()
  jolt()
  run.land()
  run.cue(120, sadTrombone)
  await run.wait(beats.ms - beats.stamp)
}

/** The clock's hands spin to twelve, and it strikes. */
export async function timeUpScript(run: Run): Promise<void> {
  run.land()
  run.show('big', TimeUpClock, { ms: run.t(THEATRE.timeUp) }, THEATRE.timeUp, { skippable: true })
  run.cue(THEATRE.timeUp * 0.44, () => {
    clockChime(3)
    haptic('medium')
  })
  await run.wait(THEATRE.timeUp)
}

/** The winner at the middle under a crown, notes coming down. The notes keep falling over the end screen. */
export async function overScript(run: Run, e: Over): Promise<void> {
  run.land()
  const { w, h } = screenSize()
  const color = colorOf(run.view, e.winner)
  const budget = THEATRE.over
  const rainMs = 3600
  cameraHome(run.t(500))
  oudRiff('win')
  run.cue(500, () => {
    fanfare(true)
    haptic('long')
  })
  run.show(
    'big',
    WinnerRise,
    {
      token: tokenOf(run.view, e.winner),
      name: nameOf(run.view, e.winner),
      drops: rain(24, w, ['note', 'coin', 'note'], 1800, 1900).map((d) => ({ ...d, delay: run.t(d.delay), ms: run.t(d.ms) })),
      bursts: [
        { x: w * 0.2, y: h * 0.18, color, delay: run.t(100), size: 170 },
        { x: w * 0.8, y: h * 0.14, color: 'var(--color-gold-lit)', delay: run.t(420), size: 170 },
        { x: w * 0.5, y: h * 0.7, color, delay: run.t(800), size: 150 },
      ],
      ms: run.t(budget + 500),
      rainMs: run.t(rainMs),
    },
    rainMs,
  )
  await run.wait(budget)
}

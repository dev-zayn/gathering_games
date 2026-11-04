import type { MonoEvent } from '@shared/protocol'
import { THEATRE } from '@shared/timing'
import { haptic } from '@/lib/miniapp'
import { cashRegister, clink, gavel, stamp, thud } from '@/lib/sound'
import { WORDS } from '../data/words'
import { nameOf } from '../lib/people'
import { bump, purseBox, screenSize } from '../lib/places'
import { BidBump } from '../moments/BidBump'
import { GavelRaps } from '../moments/GavelRaps'
import { Hammered } from '../moments/Hammered'
import { Poster } from '../moments/Poster'
import type { Run } from '../run'
import { cameraHome, jolt } from './kit'

type Open = Extract<MonoEvent, { k: 'auctionOpen' }>
type Bid = Extract<MonoEvent, { k: 'bid' }>
type Won = Extract<MonoEvent, { k: 'auctionWon' }>

const BLOWS = [220, 560, 900] as const

let lastBid = 0

/** Three raps of a gavel as wide as the screen, and the lot. */
export async function auctionOpenScript(run: Run, e: Open): Promise<void> {
  run.land()
  run.show('big', GavelRaps, { lot: e.lot, blows: BLOWS.map((b) => run.t(b)), ms: run.t(THEATRE.auctionOpen) }, THEATRE.auctionOpen, { skippable: true })
  BLOWS.forEach((b, i) => {
    run.cue(b, () => {
      gavel()
      jolt(i === 2)
      haptic(i === 2 ? 'medium' : 'short')
    })
  })
  await run.wait(THEATRE.auctionOpen)
}

/** The figure thumps up; the bidding keys are the HUD's. */
export async function bidScript(run: Run, e: Bid): Promise<void> {
  run.land()
  clink()
  const { w, h } = screenSize()
  if (lastBid) run.hide(lastBid)
  lastBid = run.show('big', BidBump, { amount: e.amount, name: nameOf(run.view, e.who), x: w / 2, y: h * 0.2, ms: run.t(800) }, 800)
  await run.wait(THEATRE.bid)
}

/** Gavel down, «بيعت!», and the lot goes off to the winner. */
export async function auctionWonScript(run: Run, e: Won): Promise<void> {
  const beats = { blow: 320, stamp: 620, leave: 1460, ms: THEATRE.auctionWon }
  run.show(
    'big',
    Hammered,
    { lot: e.lot, name: nameOf(run.view, e.who), amount: e.amount, blow: run.t(beats.blow), stampAt: run.t(beats.stamp), leaveAt: run.t(beats.leave), purse: purseBox(e.who), ms: run.t(beats.ms) },
    beats.ms,
    { skippable: true },
  )
  await run.wait(beats.blow)
  gavel()
  jolt(true)
  haptic('medium')
  await run.wait(beats.stamp - beats.blow)
  stamp()
  run.land()
  run.cue(300, cashRegister)
  await run.wait(beats.leave - beats.stamp)
  await run.wait(beats.ms - beats.leave)
  bump(`purse:${e.who}`)
  cameraHome()
}

/** Nobody wanted it. */
export async function auctionVoidScript(run: Run): Promise<void> {
  run.land()
  const { w, h } = screenSize()
  thud()
  run.show('big', Poster, { x: w / 2, y: h * 0.36, ms: run.t(THEATRE.auctionVoid + 200), plate: 'paper', size: 'text-32', children: WORDS.unsold }, THEATRE.auctionVoid + 200)
  await run.wait(THEATRE.auctionVoid)
  cameraHome()
}

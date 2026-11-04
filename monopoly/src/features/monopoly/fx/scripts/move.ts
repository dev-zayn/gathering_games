import { BOARD, deedAt, GO } from '@shared/data/board'
import type { MonoEvent } from '@shared/protocol'
import { THEATRE } from '@shared/timing'
import { clink, hop } from '@/lib/sound'
import { walk } from '../../stage/geometry'
import { stage } from '../../stage/controls'
import { signed } from '../data/words'
import { spray } from '../lib/flight-plan'
import { tileBox } from '../lib/places'
import { ForSaleSign } from '../moments/ForSaleSign'
import { Flights } from '../moments/Flights'
import { Poster } from '../moments/Poster'
import { Word } from '../moments/Word'
import type { Run } from '../run'

type Move = Extract<MonoEvent, { k: 'move' }>
type Land = Extract<MonoEvent, { k: 'land' }>
type OfferBuy = Extract<MonoEvent, { k: 'offerBuy' }>

// The budget's base: the camera gets going, the token settles (the board's own 150 ms).
const SETTLE = 150
const CROUCH = THEATRE.hopBase - SETTLE

/** Across انطلق on the way, walking forward: the salary's burst, before the money itself arrives as a `cash`. */
function passGo(run: Run) {
  const go = tileBox(GO)
  const at = { x: Math.max(70, Math.min(window.innerWidth - 70, go.x)), y: Math.max(120, go.y - 30) }
  clink()
  clink(0.07)
  clink(0.14)
  run.show('big', Flights, { items: spray(at, 6, run.t(520)) }, 620)
  run.show('big', Poster, { x: at.x, y: at.y - 24, ms: run.t(900), plate: 'gold', size: 'text-28', tilt: -5, children: signed(200) }, 900)
}

/**
 * The walk: the camera to the first space, a tick per hop climbing in pitch, and
 * the table takes the move on arrival. The camera stays on the landed space:
 * going back is for the end of the action, not each step.
 */
export async function moveScript(run: Run, e: Move): Promise<void> {
  const steps = Math.abs(e.steps)
  const path = walk(e.from, e.steps)
  void stage.focus(e.from, { ms: run.t(THEATRE.hopBase) })
  await run.wait(CROUCH)
  await run.until(
    stage.hop(e.who, e.from, e.steps, {
      stepMs: run.t(THEATRE.hopStep),
      onStep: (tile, index) => {
        if (run.skipped) return
        hop(1 + Math.min(16, index) * 0.075)
        if (tile === GO && e.steps > 0 && index < path.length - 1) passGo(run)
      },
    }),
    // The walk's settle on the last space is the board's and does not speed up.
    steps * THEATRE.hopStep + SETTLE * run.speed,
  )
  run.land()
  stage.pulse(e.to)
}

/** At rest on a space that does nothing itself: its name lifts off it. */
export async function landScript(run: Run, e: Land): Promise<void> {
  run.land()
  stage.pulse(e.tile, undefined, run.t(THEATRE.land))
  const box = tileBox(e.tile)
  const space = BOARD[e.tile]
  if (space) run.show('world', Word, { x: box.x, y: box.y - 26, ms: run.t(1000), tone: 'paper', size: 'text-18', rise: 22, slip: true, children: space.name }, 1000)
  await run.wait(THEATRE.land)
}

/** An unowned deed: the camera is on it, a price board drops. The key to buy is the HUD's. */
export async function offerBuyScript(run: Run, e: OfferBuy): Promise<void> {
  run.land()
  const deed = deedAt(e.tile)
  stage.pulse(e.tile, 'var(--color-gold-lit)', run.t(THEATRE.offerBuy))
  const box = tileBox(e.tile)
  if (deed) run.show('world', ForSaleSign, { price: deed.price, x: box.x, y: box.y, ms: run.t(1500) }, 1500)
  await run.wait(THEATRE.offerBuy)
}


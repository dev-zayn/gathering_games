import type { MonoEvent } from '@shared/protocol'
import { THEATRE } from '@shared/timing'
import { haptic } from '@/lib/miniapp'
import { bell, fanfare, hop as hopSound, pop, thud } from '@/lib/sound'
import { rememberDeck } from '../lib/deck-memory'
import { colorOf, nameOf, tokenOf } from '../lib/people'
import { tokenBox } from '../lib/places'
import { OrderParade } from '../moments/OrderParade'
import { PoofAt } from '../moments/PoofAt'
import { Ring } from '../moments/Ring'
import { TieClash } from '../moments/TieClash'
import { YourTurnBanner } from '../moments/YourTurnBanner'
import type { Run } from '../run'
import { cameraHome } from './kit'

type Turn = Extract<MonoEvent, { k: 'turn' }>
type Picked = Extract<MonoEvent, { k: 'picked' }>
type OrderTie = Extract<MonoEvent, { k: 'orderTie' }>
type OrderSet = Extract<MonoEvent, { k: 'orderSet' }>

/** A new turn: the camera comes home, a soft ring goes out from the token, and on this player's phone «دورك!». */
export async function turnScript(run: Run, e: Turn): Promise<void> {
  run.land()
  rememberDeck(null)
  cameraHome(run.t(420))
  const box = tokenBox(e.who)
  const color = colorOf(run.view, e.who)
  run.show('world', Ring, { x: box.x, y: box.y, size: 54, color, ms: run.t(650), delay: run.t(90) }, 760)
  run.show('world', Ring, { x: box.x, y: box.y, size: 54, color, ms: run.t(650), delay: run.t(280) }, 950)
  if (e.who === run.me) {
    bell()
    haptic('medium')
    run.show('big', YourTurnBanner, { ms: run.t(1050) }, 1050)
  }
  await run.wait(THEATRE.turn)
}

/** A token set on the table: a pop of dust where it lands. */
export async function pickedScript(run: Run, e: Picked): Promise<void> {
  run.land()
  const box = tokenBox(e.who)
  pop()
  run.show('world', PoofAt, { x: box.x, y: box.y, ms: run.t(520), kind: 'dust', size: 'size-20' }, 520)
  await run.wait(THEATRE.picked)
}

/** Tied for first: they clash, and roll again. */
export async function orderTieScript(run: Run, e: OrderTie): Promise<void> {
  run.land()
  run.show('big', TieClash, { tokens: e.who.map((id) => tokenOf(run.view, id)), ms: run.t(THEATRE.orderTie + 300) }, THEATRE.orderTie + 300)
  run.cue(THEATRE.orderTie * 0.3, thud)
  await run.wait(THEATRE.orderTie)
}

/** The order of play: a little parade, the first crowned. */
export async function orderSetScript(run: Run, e: OrderSet): Promise<void> {
  run.land()
  const stepMs = Math.min(150, 900 / Math.max(1, e.order.length))
  run.show('big', OrderParade, { seats: e.order.map((id) => ({ token: tokenOf(run.view, id), name: nameOf(run.view, id) })), stepMs: run.t(stepMs), ms: run.t(THEATRE.orderSet) }, THEATRE.orderSet, { skippable: true })
  e.order.forEach((_, i) => {
    run.cue(i * stepMs + 250, () => {
      hopSound(1 + i * 0.12)
    })
  })
  run.cue(e.order.length * stepMs + 120, () => {
    fanfare()
    haptic('medium')
  })
  await run.wait(THEATRE.orderSet)
}


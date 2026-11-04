import type { MonoEvent } from '@shared/protocol'
import { THEATRE } from '@shared/timing'
import { haptic } from '@/lib/miniapp'
import { clink, hammerDown, pop, whoosh } from '@/lib/sound'
import { stage } from '../../stage/controls'
import { WORDS, rentMissedSub } from '../data/words'
import { colorOf, nameOf, tokenOf } from '../lib/people'
import { rain } from '../lib/flight-plan'
import { tileBox, tokenBox } from '../lib/places'
import { Poster } from '../moments/Poster'
import { Rain } from '../moments/Rain'
import { RentTag } from '../moments/RentTag'
import { SpeechBubble } from '../moments/SpeechBubble'
import { TileFlash } from '../moments/TileFlash'
import { TokenHop } from '../moments/TokenHop'
import type { Run } from '../run'

type Due = Extract<MonoEvent, { k: 'rentDue' }>
type Asked = Extract<MonoEvent, { k: 'rentAsked' }>
type Missed = Extract<MonoEvent, { k: 'rentMissed' }>

/** The space flashes in the owner's colour; «إيجار N» rises over it. */
export async function rentDueScript(run: Run, e: Due): Promise<void> {
  run.land()
  const color = colorOf(run.view, e.owner)
  const box = tileBox(e.tile)
  stage.pulse(e.tile, color, run.t(THEATRE.rentDue))
  run.show('world', TileFlash, { box, color, ms: run.t(THEATRE.rentDue), beats: 2 }, THEATRE.rentDue)
  run.show('world', RentTag, { amount: e.amount, times: e.times, x: box.x, y: box.y - 40, color, ms: run.t(THEATRE.rentDue + 280), delay: run.t(110) }, THEATRE.rentDue + 400)
  run.cue(140, () => {
    clink()
    if (e.payer === run.me || e.owner === run.me) haptic('short')
  })
  await run.wait(THEATRE.rentDue)
}

/** The owner's token jumps and shouts for it. The bubble outlives the budget, over the money flying. */
export async function rentAskedScript(run: Run, e: Asked): Promise<void> {
  run.land()
  const box = tokenBox(e.owner)
  pop()
  run.show('world', TokenHop, { token: tokenOf(run.view, e.owner), x: box.x, y: box.y - 12, ms: run.t(620), kind: 'shout' }, 620)
  run.show('world', SpeechBubble, { text: WORDS.rentMine, x: box.x, y: box.y - 66, ms: run.t(1000) }, 1000)
  if (e.owner === run.me || e.payer === run.me) haptic('medium')
  await run.wait(THEATRE.rentAsked)
}

/** Nobody asked in time: the coins fall away; the payer's token skips off, pleased. */
export async function rentMissedScript(run: Run, e: Missed): Promise<void> {
  run.land()
  const box = tileBox(e.tile)
  const payer = tokenBox(e.payer)
  whoosh()
  run.cue(180, hammerDown)
  run.show('world', Rain, { drops: rain(9, 1, ['coin'], run.t(300), run.t(800), { x: box.x, r: 64 }), top: box.y - 40, bottom: box.y + 260 }, 1100)
  run.show('world', TokenHop, { token: tokenOf(run.view, e.payer), x: payer.x, y: payer.y - 10, ms: run.t(THEATRE.rentMissed), kind: 'cheeky' }, THEATRE.rentMissed)
  run.show(
    'big',
    Poster,
    {
      x: window.innerWidth / 2,
      y: window.innerHeight * 0.68,
      ms: run.t(1300),
      plate: 'crimson',
      size: 'text-32',
      sub: rentMissedSub(e.owner === run.me, e.payer === run.me, nameOf(run.view, e.owner), nameOf(run.view, e.payer)),
      children: WORDS.rentGone,
    },
    1300,
  )
  await run.wait(THEATRE.rentMissed)
}

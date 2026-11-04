import { JAIL } from '@shared/data/board'
import type { MonoEvent } from '@shared/protocol'
import { THEATRE } from '@shared/timing'
import { haptic } from '@/lib/miniapp'
import { barsSlam, siren, stamp, whoosh } from '@/lib/sound'
import { stage } from '../../stage/controls'
import { WORDS } from '../data/words'
import { middle, tileBox } from '../lib/places'
import { BarsDrop } from '../moments/BarsDrop'
import { JailDrama } from '../moments/JailDrama'
import { PoofAt } from '../moments/PoofAt'
import { Poster } from '../moments/Poster'
import type { Run } from '../run'
import { jolt } from './kit'

type Jailed = Extract<MonoEvent, { k: 'jailed' }>
type Released = Extract<MonoEvent, { k: 'released' }>

/** Lights and a siren, the token grabbed off the board, the door over the whole screen, «توقيف!». */
export async function jailedScript(run: Run, e: Jailed): Promise<void> {
  const beats = { fly: 760, slam: 880, rise: 1540, ms: THEATRE.jailed }
  const mine = e.who === run.me
  siren(beats.ms / 1000 / run.speed)
  if (mine) haptic('medium')
  run.show('big', JailDrama, { slam: run.t(beats.slam), rise: run.t(beats.rise), ms: run.t(beats.ms), sub: e.why === 'doubles' ? WORDS.threeDoubles : undefined }, beats.ms, { skippable: true })
  whoosh()
  await run.until(stage.flyToken(e.who, JAIL, run.t(beats.fly)), beats.fly)
  run.land()
  await run.wait(beats.slam - 40 - beats.fly)
  run.cue(40, () => {
    barsSlam()
    jolt(true)
    haptic('long')
  })
  run.cue(40 + 110 + 120, stamp)
  await run.wait(beats.rise - beats.slam + 40)
  run.cue(40, whoosh)
  await run.wait(beats.ms - beats.rise)
}

const RELEASE_WORD: Readonly<Record<Released['how'], string>> = {
  pay: WORDS.paidOut,
  card: WORDS.wasta,
  doubles: WORDS.free,
  forced: WORDS.paidOut,
}

/** Out: the door lifts off the screen, and the word. */
export async function releasedScript(run: Run, e: Released): Promise<void> {
  run.land()
  const { x, y } = middle()
  const box = tileBox(JAIL)
  whoosh()
  if (e.who === run.me) haptic('medium')
  run.show('big', BarsDrop, { slam: 0, rise: run.t(120), ms: run.t(THEATRE.released * 0.8), startDown: true }, THEATRE.released)
  run.show('big', Poster, { x, y: y * 0.72, ms: run.t(THEATRE.released + 200), delay: run.t(120), plate: e.how === 'card' ? 'gold' : 'jade', size: e.how === 'pay' || e.how === 'forced' ? 'text-32' : 'text-48', children: RELEASE_WORD[e.how] }, THEATRE.released + 320)
  run.show('world', PoofAt, { x: box.x, y: box.y, ms: run.t(THEATRE.released), kind: 'spark', size: 'size-32' }, THEATRE.released)
  stage.pulse(JAIL, undefined, run.t(THEATRE.released))
  await run.wait(THEATRE.released)
}

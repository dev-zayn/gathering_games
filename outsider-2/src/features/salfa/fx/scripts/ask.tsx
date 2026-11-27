import type { SalfaEvent } from '@shared/protocol'
import { haptic } from '@/lib/miniapp'
import { blip, pop, whoosh } from '@/lib/sound'
import { QMark } from '../../art'
import { Bubble } from '../moments/Bubble'
import { Flyer } from '../moments/Flyer'
import type { Run } from '../run'
import { seatAt } from './kit'

type Of<K extends SalfaEvent['k']> = Extract<SalfaEvent, { k: K }>

/** Whose question: the asker lights up, a question mark flies to the one they ask. */
export async function turnScript(r: Run, e: Of<'turn'>): Promise<void> {
  r.land()
  if (e.asker === r.me) haptic('medium')
  whoosh()
  r.show('world', Flyer, { from: seatAt(e.asker), to: seatAt(e.target), ms: r.t(620), lift: 50, size: 30, turn: 20, children: <QMark className="size-full" /> }, 700)
  await r.wait(800)
}

/** Out loud, asked and answered: a small «✓» over the one who answered. */
export async function askedScript(r: Run, e: Of<'asked'>): Promise<void> {
  pop()
  r.show('world', Bubble, { at: seatAt(e.target), text: '✓', tone: 'saffron' }, 700)
  await r.wait(400)
  r.land()
}

/** A typed question, over the asker's head. */
export async function qScript(r: Run, e: Of<'q'>): Promise<void> {
  const line = r.view.thread[e.line]
  blip(true)
  if (e.target === r.me) haptic('medium')
  if (line) r.show('world', Bubble, { at: seatAt(e.asker), text: line.q, tone: 'paper' }, 3200)
  await r.wait(1000)
  r.land()
}

/** A typed answer, over the head of the one asked. */
export async function aScript(r: Run, e: Of<'a'>): Promise<void> {
  const line = r.view.thread[e.line]
  blip(false)
  if (line?.a) r.show('world', Bubble, { at: seatAt(e.target), text: line.a, tone: 'saffron' }, 3000)
  await r.wait(1000)
  r.land()
}

const SKIPPED = { time: 'ما لحگ! 💤', away: 'طلع من الگعدة', host: 'عبّرناه' } as const

/** A turn gone by. */
export async function skipScript(r: Run, e: Of<'skip'>): Promise<void> {
  r.show('world', Bubble, { at: seatAt(e.who), text: SKIPPED[e.why], tone: 'sky' }, 1300)
  await r.wait(650)
  r.land()
}

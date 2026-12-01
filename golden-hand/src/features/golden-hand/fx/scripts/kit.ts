import type { RunEvent } from '@shared/run/types'
import { ITEMS } from '@shared/run'
import * as sfx from '@/lib/sound'
import { plus } from '../../lib/format'
import { Word } from '../moments/Word'
import { pulseStore } from '../pulse-store'
import type { Run } from '../run'

type Of<K extends RunEvent['k']> = Extract<RunEvent, { k: K }>

/** A table slipped past: the gift it gave. */
export async function skipScript(r: Run): Promise<void> {
  const e = r.e as Of<'skip'>
  const text = e.gift.kind === 'money' ? `${plus(e.gift.amount)} فيش` : ITEMS[e.gift.id].name
  if (e.gift.kind === 'money') sfx.coin()
  else sfx.whoosh()
  r.show('world', Word, { text: `تجاوزت الطاولة: ${text}`, tone: e.gift.kind === 'money' ? 'money' : 'gold' }, 1100)
  await r.wait(800)
}

export async function buyScript(r: Run): Promise<void> {
  sfx.coin()
  await r.wait(260)
}

export async function sellScript(r: Run): Promise<void> {
  sfx.coin()
  sfx.coin(0.08)
  await r.wait(260)
}

export async function rerollScript(r: Run): Promise<void> {
  sfx.riffle()
  await r.wait(360)
}

/** An item used: its name read out, the cards it touched already wearing their change. */
export async function itemScript(r: Run): Promise<void> {
  const e = r.e as Of<'use'>
  const item = ITEMS[e.item]
  if (e.money) sfx.coin()
  else sfx.chime(6)
  r.show('world', Word, { text: item.name, tone: item.kind === 'ticket' ? 'gold' : 'emerald' }, 1000)
  await r.wait(650)
}

/** A charm gathered more. */
export async function growScript(r: Run): Promise<void> {
  const e = r.e as Of<'grow'>
  pulseStore.fire({ charm: e.charm }, '↑', 'grow')
  sfx.chime(10)
  await r.wait(340)
}

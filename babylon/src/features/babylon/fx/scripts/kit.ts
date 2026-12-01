import type { RunEvent } from '@shared/run/types'
import { ITEMS } from '@shared/run'
import * as sfx from '@/lib/sound'
import { plus } from '../../lib/format'
import { Word } from '../moments/Word'
import { pulseStore } from '../pulse-store'
import type { Run } from '../run'

type Of<K extends RunEvent['k']> = Extract<RunEvent, { k: K }>

/** Slipped past a guard: the gift it gave. */
export async function skipScript(r: Run): Promise<void> {
  const e = r.e as Of<'skip'>
  const text = e.gift.kind === 'silver' ? `${plus(e.gift.amount)} فضة` : ITEMS[e.gift.id].name
  if (e.gift.kind === 'silver') sfx.coin()
  else sfx.whoosh()
  r.show('world', Word, { text: `تسلّلت: ${text}`, tone: e.gift.kind === 'silver' ? 'silver' : 'gold' }, 1100)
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
  if (e.silver) sfx.coin()
  else sfx.glaze(6)
  r.show('world', Word, { text: item.name, tone: item.kind === 'tablet' ? 'gold' : 'glaze' }, 1000)
  await r.wait(650)
}

/** A seal gathered more. */
export async function growScript(r: Run): Promise<void> {
  const e = r.e as Of<'grow'>
  pulseStore.fire({ seal: e.seal }, '↑', 'grow')
  sfx.glaze(10)
  await r.wait(340)
}

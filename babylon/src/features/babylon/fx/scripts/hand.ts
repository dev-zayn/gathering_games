import type { RunEvent } from '@shared/run/types'
import * as sfx from '@/lib/sound'
import { KeeperWakes } from '../moments/KeeperWakes'
import { Word } from '../moments/Word'
import type { Run } from '../run'
import { shownStore } from '../shown-store'
import { CARD_MS } from '../timing'

/** Cards into the hand one after another, a flick each. */
async function dealIn(r: Run, cards: readonly number[]) {
  for (const id of cards) {
    const hand = shownStore.get().hand
    if (!hand.includes(id)) shownStore.patch({ hand: [...hand, id] })
    if (!r.skipped) sfx.deal()
    await r.wait(CARD_MS)
  }
}

/** A trial begins: a keeper wakes first, then the hand is dealt. */
export async function dealScript(r: Run): Promise<void> {
  const e = r.e as Extract<RunEvent, { k: 'deal' }>
  const run = r.view.run
  shownStore.patch({ stage: 'trial', hand: [], table: [], total: 0, count: null, leaving: [] })
  if (run?.trial === 2) {
    const keeper = run.keepers[run.gate - 1]
    if (keeper) {
      sfx.growl()
      r.show('big', KeeperWakes, { id: keeper, suit: run.silencedSuit }, 1700, { skippable: true })
      await r.wait(1500)
    }
  }
  sfx.riffle()
  await r.wait(160)
  await dealIn(r, e.cards)
}

export async function drawScript(r: Run): Promise<void> {
  const e = r.e as Extract<RunEvent, { k: 'draw' }>
  await r.wait(80)
  await dealIn(r, e.cards)
}

export async function discardScript(r: Run): Promise<void> {
  const e = r.e as Extract<RunEvent, { k: 'discard' }>
  shownStore.patch({ leaving: [...e.cards] })
  sfx.sweep()
  await r.wait(320)
  shownStore.patch({ hand: shownStore.get().hand.filter((id) => !e.cards.includes(id)), leaving: [] })
}

/** Pazuzu's wind takes a card out of the hand. */
export async function blownScript(r: Run): Promise<void> {
  const e = r.e as Extract<RunEvent, { k: 'blown' }>
  sfx.whoosh()
  r.show('world', Word, { text: 'هبّت ريح پازوزو', tone: 'curse' }, 900)
  await r.wait(250)
  shownStore.patch({ leaving: [...e.cards] })
  await r.wait(380)
  shownStore.patch({ hand: shownStore.get().hand.filter((id) => !e.cards.includes(id)), leaving: [] })
}

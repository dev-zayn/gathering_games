import type { RunEvent, ScoreStep } from '@shared/run/types'
import * as sfx from '@/lib/sound'
import { haptic } from '@/lib/miniapp'
import { Nothing } from '../moments/Nothing'
import { pulseStore, wordsOf, type Target } from '../pulse-store'
import type { Run } from '../run'
import { shownStore, type Count } from '../shown-store'
import { stepMs } from '../timing'

type Play = Extract<RunEvent, { k: 'play' }>

const targetOf = (st: Exclude<ScoreStep, { k: 'hand' }>): Target => (st.k === 'charm' ? { charm: st.charm } : { card: st.card })

/** One beat: the card or charm speaks, the plate's numbers move, a tick a little higher each time. */
function beat(st: Exclude<ScoreStep, { k: 'hand' }>, i: number, loud: boolean) {
  if (st.k === 'card' && st.silenced) {
    pulseStore.fire(targetOf(st), 'ملغاة', 'silenced')
    if (loud) sfx.thud()
    return
  }
  const w = wordsOf(st.add)
  pulseStore.fire(targetOf(st), w.text, w.tone)
  if (!loud) return
  if (w.tone === 'times') {
    sfx.times()
    haptic('medium')
  } else if (w.tone === 'mult') sfx.chime(i)
  else if (w.tone === 'money') sfx.coin()
  else sfx.count(i)
}

/**
 * A play: the cards leave the hand for the table, the hand's name and base land
 * in the plate, each card and charm speaks in turn while points and mult climb,
 * points × mult lands, and the score runs into the trial's total. A tap hurries
 * it to the end.
 */
export async function playScript(r: Run): Promise<void> {
  const e = r.e as Play
  const s = shownStore.get()
  // An empty moment: while it is up, a tap anywhere hurries the count.
  const hurry = r.show('world', Nothing, {}, 60_000, { skippable: true })
  shownStore.patch({ hand: s.hand.filter((id) => !e.cards.includes(id)), table: [...e.cards], count: null })
  sfx.lay()
  await r.wait(420)
  const head = e.steps[0]
  let count: Count = { hand: e.hand, level: e.level, points: head?.points ?? e.points, mult: head?.mult ?? e.mult, score: null }
  shownStore.patch({ count })
  await r.wait(360)
  const ms = stepMs(e.steps.length)
  let i = 0
  for (const st of e.steps) {
    if (st.k === 'hand') continue
    beat(st, i++, !r.skipped)
    count = { ...count, points: st.points, mult: st.mult }
    shownStore.patch({ count })
    await r.wait(ms)
  }
  count = { ...count, points: e.points, mult: e.mult, score: e.score }
  shownStore.patch({ count })
  if (!r.skipped) {
    sfx.land()
    haptic(e.score >= 1000 ? 'medium' : 'short')
  }
  await r.wait(760)
  shownStore.patch({ total: e.total })
  await r.wait(640)
  pulseStore.clear()
  shownStore.patch({ table: [], count: null })
  r.hide(hurry)
  await r.wait(260)
}

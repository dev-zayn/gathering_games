import type { MonoEvent } from '@shared/protocol'
import { THEATRE } from '@shared/timing'
import { haptic } from '@/lib/miniapp'
import { clink, paperSlap, swish, whoosh } from '@/lib/sound'
import { rememberDeck } from '../lib/deck-memory'
import { deckBox, purseBox } from '../lib/places'
import { CardReveal } from '../moments/CardReveal'
import { Flights } from '../moments/Flights'
import type { Run } from '../run'

type CardEvent = Extract<MonoEvent, { k: 'card' }>
type JailCard = Extract<MonoEvent, { k: 'jailCard' }>

/** A card off the stack: read in the middle of the screen. The drawer may tap it away. The walk it orders is the next event's. */
export async function cardScript(run: Run, e: CardEvent): Promise<void> {
  const beats = { lifted: 180, arrive: 520, flipped: 860, leave: 2200, ms: THEATRE.card }
  rememberDeck(e.deck)
  run.land()
  swish()
  run.show(
    'big',
    CardReveal,
    {
      deck: e.deck,
      card: e.card,
      from: deckBox(e.deck),
      lifted: run.t(beats.lifted),
      arrive: run.t(beats.arrive),
      flipped: run.t(beats.flipped),
      leave: run.t(beats.leave),
      ms: run.t(beats.ms),
    },
    beats.ms,
    { skippable: e.who === run.me },
  )
  run.cue(beats.lifted, whoosh)
  run.cue(beats.arrive, () => {
    swish()
    if (e.who === run.me) haptic('medium')
  })
  run.cue(beats.flipped, paperSlap)
  run.cue(beats.leave, swish)
  await run.wait(beats.ms)
}

/** A way out of jail goes into the purse, or comes out of it. */
export async function jailCardScript(run: Run, e: JailCard): Promise<void> {
  const purse = purseBox(e.who)
  const deck = deckBox(e.deck)
  const [from, to] = e.delta > 0 ? [deck, purse] : [purse, deck]
  run.show('big', Flights, { items: [{ art: 'key', from, to, delay: 0, ms: run.t(THEATRE.jailCard), lift: 60, spin: 200, s0: 1, s1: 0.7 }] }, THEATRE.jailCard)
  await run.wait(THEATRE.jailCard - 40)
  clink()
  run.land()
  await run.wait(40)
}

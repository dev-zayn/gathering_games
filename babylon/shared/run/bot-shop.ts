// The bot in the bazaar: seals in the order they pay best, tablets for the
// hands it plays, silver kept back for interest, the weakest seal sold for a
// much better one, rerolls with what is left over.

import { ITEMS } from './data/items'
import { MAX_ITEMS, MAX_SEALS, rerollCostOf, sellPriceOf } from './derived'
import type { HandType, ItemId, OwnedSeal, Run, RunAction, SealId } from './types'

/** How much the bot wants each seal (a rough sense of its power). */
const WORTH: Readonly<Record<SealId, number>> = {
  scribe: 6,
  farmer: 4,
  ishtar: 4,
  shamash: 4,
  sin: 4,
  marduk: 4,
  enkidu: 7,
  rivers: 5,
  pebbles: 3,
  priestess: 4,
  merchant: 3,
  caravan: 2,
  bricks: 4,
  dawn: 5,
  silent: 4,
  trio: 5,
  ziggurat: 4,
  gardens: 6,
  palm: 5,
  sixty: 4,
  eclipse: 4,
  knuckles: 6,
  treasury: 5,
  bag: 6,
  porter: 5,
  echo: 4,
  lamassu: 7,
  hammurabi: 6,
  gilgamesh: 9,
  nebuchadnezzar: 5,
  tiamat: 10,
  epic: 6,
}

/** Seals that multiply speak best last. */
const TIMES = new Set<SealId>(['sixty', 'eclipse', 'knuckles', 'hammurabi', 'gilgamesh', 'tiamat', 'epic', 'nebuchadnezzar'])

/** The hands worth a tablet. */
const LEVELLED = new Set<HandType>(['pair', 'twoPair', 'three', 'straight', 'flush', 'fullHouse'])

/** Silver kept back: none while the string is thin, then enough for the whole interest. */
const reserveOf = (run: Run): number => (run.seals.length < 3 ? 0 : run.seals.length < 5 ? 5 : 20)

/** The string in its best order: the adding seals first, the multiplying ones last. */
function arranged(seals: readonly OwnedSeal[]): number[] {
  return [...seals.filter((s) => !TIMES.has(s.id)), ...seals.filter((s) => TIMES.has(s.id))].map((s) => s.uid)
}

function wantsItem(run: Run, id: ItemId, spare: number): boolean {
  if (id === 'omen:treasure') return true
  const info = ITEMS[id]
  if (info.hand !== undefined) return LEVELLED.has(info.hand)
  return spare >= 8 && (id === 'omen:lapis' || id === 'omen:cuneiform' || id === 'omen:gold' || id === 'omen:twin') && run.items.length === 0
}

/** The bot's move in the bazaar (its tablets already used). */
export function shopMove(run: Run): RunAction {
  const order = arranged(run.seals)
  if (order.some((uid, i) => run.seals[i]?.uid !== uid)) return { type: 'arrange', seals: order }

  const goods = run.bazaar?.goods ?? []
  const reserve = reserveOf(run)
  const weakest = [...run.seals].sort((a, b) => WORTH[a.id] - WORTH[b.id])[0]
  for (const [stall, good] of goods.entries()) {
    if (!good) continue
    const spare = run.silver - good.price
    if (good.kind === 'seal') {
      if (run.seals.length < MAX_SEALS && spare >= Math.min(reserve, 5)) return { type: 'buy', stall }
      if (run.seals.length >= MAX_SEALS && weakest && WORTH[good.id] >= WORTH[weakest.id] + 2) {
        const back = sellPriceOf(run, weakest.uid) ?? 0
        if (spare + back >= reserve) return { type: 'sell', uid: weakest.uid }
      }
    } else if (run.items.length < MAX_ITEMS && spare >= reserve && wantsItem(run, good.id, spare)) {
      return { type: 'buy', stall }
    }
  }

  // Silver above the interest's is better spent looking for more.
  const rerolls = run.bazaar?.rerolls ?? 0
  if (rerolls < 4 && run.silver - rerollCostOf(run) >= reserve + 4) return { type: 'reroll' }
  return { type: 'leave' }
}


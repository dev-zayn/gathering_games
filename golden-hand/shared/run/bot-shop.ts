// The bot in the shop: charms in the order they pay best, tickets for the
// hands it plays, money kept back for interest, the weakest charm sold for a
// much better one, rerolls with what is left over.

import { ITEMS } from './data/items'
import { MAX_ITEMS, MAX_CHARMS, rerollCostOf, sellPriceOf } from './derived'
import type { HandType, ItemId, OwnedCharm, Run, RunAction, CharmId } from './types'

/** How much the bot wants each charm (a rough sense of its power). */
const WORTH: Readonly<Record<CharmId, number>> = {
  watch: 6,
  tophat: 4,
  clover: 4,
  rose: 4,
  ring: 4,
  feather: 4,
  twins: 7,
  dancers: 5,
  change: 3,
  portrait: 4,
  wallet: 3,
  tip: 2,
  fireplace: 4,
  bell: 5,
  glove: 4,
  trio: 5,
  staircase: 4,
  peacock: 6,
  orchid: 5,
  die: 4,
  jewel: 4,
  wheel: 6,
  safe: 5,
  pocket: 6,
  waiter: 5,
  mirror: 4,
  hourglass: 7,
  trophy: 6,
  eagle: 9,
  crown: 5,
  serpent: 10,
  curtain: 6,
}

/** Charms that multiply speak best last. */
const TIMES = new Set<CharmId>(['die', 'jewel', 'wheel', 'trophy', 'eagle', 'serpent', 'curtain', 'crown'])

/** The hands worth a ticket. */
const LEVELLED = new Set<HandType>(['pair', 'twoPair', 'three', 'straight', 'flush', 'fullHouse'])

/** Money kept back: none while the string is thin, then enough for the whole interest. */
const reserveOf = (run: Run): number => (run.charms.length < 3 ? 0 : run.charms.length < 5 ? 5 : 20)

/** The string in its best order: the adding charms first, the multiplying ones last. */
function arranged(charms: readonly OwnedCharm[]): number[] {
  return [...charms.filter((s) => !TIMES.has(s.id)), ...charms.filter((s) => TIMES.has(s.id))].map((s) => s.uid)
}

function wantsItem(run: Run, id: ItemId, spare: number): boolean {
  if (id === 'trick:jackpot') return true
  const info = ITEMS[id]
  if (info.hand !== undefined) return LEVELLED.has(info.hand)
  return spare >= 8 && (id === 'trick:gloss' || id === 'trick:engrave' || id === 'trick:gild' || id === 'trick:copy') && run.items.length === 0
}

/** The bot's move in the shop (its tickets already used). */
export function shopMove(run: Run): RunAction {
  const order = arranged(run.charms)
  if (order.some((uid, i) => run.charms[i]?.uid !== uid)) return { type: 'arrange', charms: order }

  const goods = run.shop?.goods ?? []
  const reserve = reserveOf(run)
  const weakest = [...run.charms].sort((a, b) => WORTH[a.id] - WORTH[b.id])[0]
  for (const [stall, good] of goods.entries()) {
    if (!good) continue
    const spare = run.money - good.price
    if (good.kind === 'charm') {
      if (run.charms.length < MAX_CHARMS && spare >= Math.min(reserve, 5)) return { type: 'buy', stall }
      if (run.charms.length >= MAX_CHARMS && weakest && WORTH[good.id] >= WORTH[weakest.id] + 2) {
        const back = sellPriceOf(run, weakest.uid) ?? 0
        if (spare + back >= reserve) return { type: 'sell', uid: weakest.uid }
      }
    } else if (run.items.length < MAX_ITEMS && spare >= reserve && wantsItem(run, good.id, spare)) {
      return { type: 'buy', stall }
    }
  }

  // Money above the interest's is better spent looking for more.
  const rerolls = run.shop?.rerolls ?? 0
  if (rerolls < 4 && run.money - rerollCostOf(run) >= reserve + 4) return { type: 'reroll' }
  return { type: 'leave' }
}


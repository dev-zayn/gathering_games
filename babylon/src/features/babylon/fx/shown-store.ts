import { useSyncExternalStore } from 'react'
import type { BabylonView } from '@shared/protocol'
import type { Card, HandType, RunEvent, Stage } from '@shared/run/types'

// The run as this phone is showing it: the hand, the cards on the table, the
// trial's total and the screen it is on. The view is the truth at once; the
// director moves this one event at a time, so a card never leaves the hand
// before its play is counted. Every card this phone has known stays in `cards`,
// so a card the clay omen destroyed can still be drawn while it crumbles.

/** The play being counted, in the count's plate. */
export interface Count {
  hand: HandType
  level: number
  points: number
  mult: number
  /** points × mult, once the count reaches it. */
  score: number | null
}

export interface Shown {
  stage: Stage | null
  hand: number[]
  table: number[]
  total: number
  count: Count | null
  /** Cards on their way out of the hand (thrown, blown): they fly before they go. */
  leaving: number[]
  cards: Readonly<Record<number, Card>>
}

const EMPTY: Shown = { stage: null, hand: [], table: [], total: 0, count: null, leaving: [], cards: {} }

let shown: Shown = EMPTY
const listeners = new Set<() => void>()

function put(next: Shown) {
  shown = next
  listeners.forEach((l) => {
    l()
  })
}

const without = (list: readonly number[], gone: readonly number[]) => list.filter((id) => !gone.includes(id))

/** The truth: what a view says, with nothing left to play. */
export function shownOf(view: BabylonView): Omit<Shown, 'cards'> {
  const run = view.run
  if (!run) return { stage: null, hand: [], table: [], total: 0, count: null, leaving: [] }
  return { stage: run.stage, hand: [...run.hand], table: [], total: run.total, count: null, leaving: [] }
}

export const sameShown = (a: Omit<Shown, 'cards'>, b: Omit<Shown, 'cards'>): boolean =>
  a.stage === b.stage && a.total === b.total && a.table.length === b.table.length && a.hand.length === b.hand.length && a.hand.every((id, i) => b.hand[i] === id)

/** One event landed on the screen. */
function landed(s: Shown, e: RunEvent): Shown {
  switch (e.k) {
    case 'deal':
      return { ...s, stage: 'trial', hand: [...e.cards], table: [], total: 0, count: null, leaving: [] }
    case 'draw':
      return { ...s, hand: [...s.hand, ...e.cards.filter((id) => !s.hand.includes(id))] }
    case 'play':
      return { ...s, hand: without(s.hand, e.cards), table: [], total: e.total, count: null }
    case 'discard':
    case 'blown':
      return { ...s, hand: without(s.hand, e.cards), leaving: [] }
    case 'use': {
      const hand = without(s.hand, e.removed)
      // The twin's copy joins the hand.
      const fresh = e.cards.map((c) => c.id).filter((id) => !hand.includes(id) && !(id in s.cards))
      return { ...s, hand: [...hand, ...fresh] }
    }
    case 'cleared':
      return { ...s, stage: 'cashout', count: null, table: [] }
    case 'lost':
      return { ...s, stage: 'lost', count: null }
    case 'won':
      return { ...s, stage: 'won' }
    default:
      return s
  }
}

export const shownStore = {
  get: (): Shown => shown,
  /** The truth, with nothing to play. */
  snap(next: Omit<Shown, 'cards'>): void {
    put({ ...next, cards: shown.cards })
  },
  /** A script moving part of the screen ahead of the event's landing. */
  patch(next: Partial<Omit<Shown, 'cards'>>): void {
    put({ ...shown, ...next })
  },
  apply(e: RunEvent): void {
    put(landed(shown, e))
  },
  /** The cards of the newest view, learnt (a card once known is never forgotten this page). */
  learn(deck: readonly Card[]): void {
    let changed = false
    const cards: Record<number, Card> = { ...shown.cards }
    for (const c of deck) {
      const had = cards[c.id]
      if (had?.rank === c.rank && had.suit === c.suit && had.finish === c.finish) continue
      cards[c.id] = c
      changed = true
    }
    if (changed) put({ ...shown, cards })
  },
  reset(): void {
    put(EMPTY)
  },
  subscribe: (l: () => void): (() => void) => {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
}

export const useShown = (): Shown => useSyncExternalStore(shownStore.subscribe, shownStore.get)

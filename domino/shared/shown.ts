// The game as one phone is showing it: the chain, its own hands, how many tiles each
// seat holds, the boneyard, whose turn it is, the knocks, the scores, a round's end.
// The view is the truth at once; the director moves this one event at a time, so a
// tile never lies on the table before it has been thrown there.

import { EMPTY_CHAIN, sameTile, type Chain, type RoundResult, type Tile } from './domino'
import type { DominoEvent, DominoView } from './protocol'

export interface Shown {
  phase: 'play' | 'round' | 'over'
  round: number
  chain: Chain
  /** This phone's own hands; null for the rest. */
  hands: (Tile[] | null)[]
  counts: number[]
  boneyard: number
  turn: number
  lead: Tile | null
  knocks: boolean[]
  scores: number[]
  result: RoundResult | null
  places: number[]
}

export const EMPTY: Shown = {
  phase: 'play',
  round: 0,
  chain: EMPTY_CHAIN,
  hands: [],
  counts: [],
  boneyard: 0,
  turn: -1,
  lead: null,
  knocks: [],
  scores: [],
  result: null,
  places: [],
}

const copyTile = (t: Tile): Tile => [t[0], t[1]]
const copyChain = (c: Chain): Chain => ({ first: c.first ? copyTile(c.first) : null, left: c.left.map(copyTile), right: c.right.map(copyTile) })

/** The truth: what a view says, with nothing left to play. */
export function shownOf(view: DominoView): Shown {
  return {
    phase: view.phase,
    round: view.round,
    chain: copyChain(view.chain),
    hands: view.hands.map((h) => (h ? h.map(copyTile) : null)),
    counts: [...view.counts],
    boneyard: view.boneyard,
    turn: view.turn,
    lead: view.lead ? copyTile(view.lead) : null,
    knocks: [...view.knocks],
    scores: [...view.scores],
    result: view.result,
    places: [...view.places],
  }
}

export const sameShown = (a: Shown, b: Shown): boolean => JSON.stringify(a) === JSON.stringify(b)

function at<T>(list: readonly T[], i: number, value: T): T[] {
  const next = [...list]
  next[i] = value
  return next
}

/** One event lands. */
export function applyEvent(s: Shown, e: DominoEvent): Shown {
  switch (e.k) {
    case 'start':
      return {
        ...EMPTY,
        hands: Array<Tile[] | null>(e.n).fill(null),
        counts: Array<number>(e.n).fill(0),
        knocks: Array<boolean>(e.n).fill(false),
        scores: Array<number>(e.n).fill(0),
      }
    case 'deal':
      return {
        ...s,
        phase: 'play',
        round: e.round,
        chain: EMPTY_CHAIN,
        hands: e.hands.map((h) => (h ? h.map(copyTile) : null)),
        counts: [...e.counts],
        boneyard: e.boneyard,
        turn: e.leader,
        lead: e.lead ? copyTile(e.lead) : null,
        knocks: s.knocks.map(() => false),
        result: null,
      }
    case 'turn':
      return { ...s, turn: e.seat }
    case 'play': {
      const laid = copyTile(e.tile)
      const chain: Chain = e.first
        ? { first: laid, left: [], right: [] }
        : e.end === 'left'
          ? { ...s.chain, left: [...s.chain.left, laid] }
          : { ...s.chain, right: [...s.chain.right, laid] }
      const hand = s.hands[e.seat]
      let hands = s.hands
      if (hand) {
        const i = hand.findIndex((t) => sameTile(t, e.tile))
        hands = at(s.hands, e.seat, i < 0 ? hand : hand.filter((_, k) => k !== i))
      }
      return {
        ...s,
        chain,
        hands,
        counts: at(s.counts, e.seat, Math.max(0, (s.counts[e.seat] ?? 0) - 1)),
        turn: e.seat,
        lead: null,
        knocks: at(s.knocks, e.seat, false),
      }
    }
    case 'draw': {
      const hand = s.hands[e.seat]
      return {
        ...s,
        hands: hand && e.tile ? at(s.hands, e.seat, [...hand, copyTile(e.tile)]) : s.hands,
        counts: at(s.counts, e.seat, (s.counts[e.seat] ?? 0) + 1),
        boneyard: Math.max(0, s.boneyard - 1),
        turn: e.seat,
      }
    }
    case 'pass':
      return { ...s, turn: e.seat, knocks: at(s.knocks, e.seat, true) }
    case 'round':
      return { ...s, phase: 'round', result: e.result, scores: [...e.scores] }
    case 'over':
      return { ...s, phase: 'over', places: [...e.places] }
  }
}

// The easy level: a beginner who looks one reply ahead and is often content
// with a decent move instead of the best one. It always takes a mate in one,
// and never strays further than a minor piece's worth from its best move, so
// it does not throw its queen away.

import { mCaptured } from '../core/consts'
import { scoreAll } from './root'
import { MATE_BOUND, type Searcher } from './search'

interface Scored {
  m: number
  s: number
}

/** How deep the beginner looks: its move and the reply, then the captures that follow. */
const EASY_DEPTH = 2

export function pickEasy(searcher: Searcher, rand: () => number, opening: boolean): number {
  const scores = scoreAll(searcher, EASY_DEPTH)
  const ranked: Scored[] = searcher.root.map((m, i) => ({ m, s: scores[i] ?? 0 }))
  ranked.sort((a, b) => b.s - a.s)
  const top = ranked[0]
  if (!top) return 0
  // A mate it can see is always played, the quickest one.
  if (top.s >= MATE_BOUND) return top.m

  const within = (cp: number): Scored[] => ranked.filter((x) => x.s >= top.s - cp)
  const any = (list: readonly Scored[]): number => (list[Math.floor(rand() * list.length)] ?? top).m

  if (opening) return any(within(25))

  const roll = rand()
  if (roll < 0.45) {
    // Its idea of the best move, give or take a little.
    let best = top
    let bestNoisy = -Infinity
    for (const x of within(40)) {
      const noisy = x.s + (rand() * 2 - 1) * 20
      if (noisy > bestNoisy) {
        bestNoisy = noisy
        best = x
      }
    }
    return best.m
  }
  if (roll < 0.75) return any(within(80).slice(0, 3))
  if (roll < 0.92) {
    // Careless: settles for a quiet move and may not notice a pawn or a piece left hanging.
    const near = within(220)
    const quiet = near.filter((x) => mCaptured(x.m) === 0).slice(0, 6)
    return any(quiet.length > 0 ? quiet : near.slice(0, 6))
  }
  // A real slip, the kind that loses a pawn or a piece; never the queen.
  return any(within(450))
}

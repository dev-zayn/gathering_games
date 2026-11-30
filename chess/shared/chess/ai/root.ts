// The root of the search: iterative deepening against the clock, the root
// move loop (where a level's noise is applied), and exact scores for every
// root move for the easy level.

import { INF, MATE, MATE_BOUND, type Searcher } from './search'

export interface SearchResult {
  move: number
  score: number
  depth: number
  nodes: number
}

/** Gives each root move a fixed random nudge in [-cp, cp]: variety without blunders. */
export function setNoise(s: Searcher, cp: number, rand: () => number): void {
  s.noise = s.root.map(() => (cp > 0 ? Math.round((rand() * 2 - 1) * cp) : 0))
}

/** Iterative deepening until the depth or time runs out; the first iteration always completes. */
export function iterate(s: Searcher, timeMs: number, maxDepth: number): SearchResult {
  const start = performance.now()
  sortRoot(s)
  let best = s.root[0] ?? 0
  let score = 0
  let done = 0
  for (let d = 1; d <= maxDepth; d++) {
    const r = rootSearch(s, d)
    if (r.move !== 0) {
      best = r.move
      score = r.score
      toFront(s, best)
    }
    if (s.stop) break
    done = d
    if (Math.abs(score) >= MATE_BOUND && d >= MATE - Math.abs(score) + 4) break
    // The next iteration takes a few times as long as this one: don't start what can't finish.
    if (performance.now() - start >= timeMs * 0.5) break
    s.deadline = start + timeMs
  }
  return { move: best, score, depth: done, nodes: s.nodes }
}

/** An exact score for every root move at `depth` (the easy level picks among them). */
export function scoreAll(s: Searcher, depth: number): number[] {
  const b = s.b
  return s.root.map((m) => {
    b.make(m)
    const score = -s.negamax(depth - 1, -INF, INF, 1, true)
    b.unmake()
    return score
  })
}

function sortRoot(s: Searcher): void {
  const keyed = s.root.map((m, i) => ({ m, i, order: s.staticOrder(m, 0, 0) }))
  keyed.sort((x, y) => y.order - x.order)
  s.root = keyed.map((k) => k.m)
  s.noise = keyed.map((k) => s.noise[k.i] ?? 0)
}

function toFront(s: Searcher, m: number): void {
  const i = s.root.indexOf(m)
  if (i <= 0) return
  s.root.splice(i, 1)
  s.root.unshift(m)
  const [n] = s.noise.splice(i, 1)
  s.noise.unshift(n ?? 0)
}

/**
 * One root iteration, choosing the move with the highest score + its noise.
 * A later move is searched with a window that it must beat after its own
 * noise, so the choice is exact without searching every move fully.
 */
function rootSearch(s: Searcher, depth: number): { move: number; score: number } {
  const b = s.b
  let best = 0
  let bestScore = -INF
  let bestNoisy = -INF
  for (let i = 0; i < s.root.length; i++) {
    const m = s.root[i] ?? 0
    // Between mates, length decides; noise must never pick a slower mate.
    const noise = best !== 0 && Math.abs(bestNoisy) >= MATE_BOUND ? 0 : (s.noise[i] ?? 0)
    b.make(m)
    let score: number
    if (best === 0) {
      score = -s.negamax(depth - 1, -INF, INF, 1, true)
    } else {
      const a = bestNoisy - noise
      score = -s.negamax(depth - 1, -a - 1, -a, 1, true)
      if (score > a && !s.stop) score = -s.negamax(depth - 1, -INF, -a, 1, true)
    }
    b.unmake()
    if (s.stop) break
    const noisy = Math.abs(score) >= MATE_BOUND ? score : score + noise
    if (best === 0 || noisy > bestNoisy) {
      best = m
      bestScore = score
      bestNoisy = noisy
    }
  }
  return { move: best, score: bestScore }
}

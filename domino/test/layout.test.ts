import { describe, expect, test } from 'bun:test'
import { boxOf, chainSpots, fullSet, LIMIT, nextSpot, overlap, place, playsOf, type Chain, type Spot, type Tile } from '../shared/domino'
import { seeded } from './helpers'

function shuffle<T>(list: readonly T[], rand: (n: number) => number): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = rand(i + 1)
    const a = out[i] as T
    out[i] = out[j] as T
    out[j] = a
  }
  return out
}

/** The number on the half of a spot nearest a neighbour. */
function facing(s: Spot, toward: Spot): number {
  // Each half's centre: lying, left (a) and right (b); standing, top (a) and bottom (b).
  const halves = s.vertical
    ? [
        { x: s.x, y: s.y - 0.5, n: s.a },
        { x: s.x, y: s.y + 0.5, n: s.b },
      ]
    : [
        { x: s.x - 0.5, y: s.y, n: s.a },
        { x: s.x + 0.5, y: s.y, n: s.b },
      ]
  const near = halves.reduce((best, h) => (Math.hypot(toward.x - h.x, toward.y - h.y) < Math.hypot(toward.x - best.x, toward.y - best.y) ? h : best))
  return near.n
}

/** A whole round's chain, laid at random from a shuffled set. */
function randomChain(seed: number): { chain: Chain; order: { tile: Tile; end: 'left' | 'right' }[] } {
  const rand = seeded(seed)
  const pool = shuffle(fullSet(), rand)
  let chain: Chain = { first: null, left: [], right: [] }
  const order: { tile: Tile; end: 'left' | 'right' }[] = []
  for (let guard = 0; guard < 200 && pool.length > 0; guard++) {
    const plays = playsOf(chain, pool)
    const p = plays[rand(plays.length)]
    if (!p) break
    const next = place(chain, p.tile, p.end)
    if (!next) throw new Error('a play that does not fit')
    order.push(p)
    chain = next
    pool.splice(
      pool.findIndex((t) => t[0] === p.tile[0] && t[1] === p.tile[1]),
      1,
    )
  }
  return { chain, order }
}

describe('the chain on the table', () => {
  test('no two tiles ever lie on each other, over a thousand random rounds', () => {
    for (let seed = 1; seed <= 1000; seed++) {
      const spots = chainSpots(randomChain(seed).chain)
      for (let i = 0; i < spots.length; i++) {
        for (let j = i + 1; j < spots.length; j++) {
          const p = spots[i]
          const q = spots[j]
          if (p && q && overlap(p, q)) throw new Error(`seed ${String(seed)}: tiles ${String(i)} and ${String(j)} overlap`)
        }
      }
    }
  })

  test('a run never strays past the edge; a corner stands at most one unit past it', () => {
    for (let seed = 1; seed <= 300; seed++) {
      const box = boxOf(chainSpots(randomChain(seed).chain))
      if (!box) continue
      expect(box.minX).toBeGreaterThanOrEqual(-LIMIT - 1)
      expect(box.maxX).toBeLessThanOrEqual(LIMIT + 1)
    }
  })

  test('every joint puts matching numbers face to face', () => {
    for (let seed = 1; seed <= 300; seed++) {
      const { chain } = randomChain(seed)
      const spots = chainSpots(chain)
      const first = spots[0]
      if (!first) continue
      const lefts = spots.slice(1, 1 + chain.left.length)
      const rights = spots.slice(1 + chain.left.length)
      for (const arm of [lefts, rights]) {
        let prev = first
        for (const s of arm) {
          const a = facing(prev, s)
          const b = facing(s, prev)
          if (a !== b) throw new Error(`seed ${String(seed)}: ${String(a)} meets ${String(b)}`)
          prev = s
        }
      }
    }
  })

  test('nothing laid ever moves: each spot stays where it was when its tile was laid', () => {
    for (let seed = 1; seed <= 100; seed++) {
      const { order } = randomChain(seed)
      let chain: Chain = { first: null, left: [], right: [] }
      for (const p of order) {
        const before = chainSpots(chain)
        const next = place(chain, p.tile, p.end)
        if (!next) throw new Error('no fit')
        const laid = next.first && chain.first ? (p.end === 'left' ? next.left.at(-1) : next.right.at(-1)) : next.first
        if (!laid) throw new Error('nothing laid')
        const predicted = nextSpot(chain, laid, p.end)
        chain = next
        const after = chainSpots(chain)
        // Old tiles keep their places; the new one lands where nextSpot said.
        const old = before.map((s) => JSON.stringify(s))
        expect(after.filter((s) => old.includes(JSON.stringify(s)))).toHaveLength(before.length)
        expect(after.some((s) => JSON.stringify(s) === JSON.stringify(predicted))).toBe(true)
      }
    }
  })
})

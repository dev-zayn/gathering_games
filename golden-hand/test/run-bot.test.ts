// The bot plays whole runs: never a refused move, and after every step the
// run keeps its shape (the cards in one place each, the limits held).

import { describe, expect, test } from 'bun:test'
import { MAX_ITEMS, MAX_CHARMS, act, botAction, newRun } from '../shared/run'
import type { Run } from '../shared/run'

/** What must hold after every move. */
function checkShape(run: Run): void {
  const deck = new Set(run.deck.map((c) => c.id))
  expect(deck.size).toBe(run.deck.length)
  const places = [...run.hand, ...run.draw, ...run.spent]
  expect(new Set(places).size).toBe(places.length)
  for (const id of places) expect(deck.has(id)).toBe(true)
  expect(run.hand.length).toBeLessThanOrEqual(run.handSize + (run.stage === 'trial' ? 2 : 0))
  if (run.stage === 'trial') expect(places.length).toBe(run.deck.length)
  expect(run.money).toBeGreaterThanOrEqual(0)
  expect(run.charms.length).toBeLessThanOrEqual(MAX_CHARMS)
  expect(new Set(run.charms.map((s) => s.id)).size).toBe(run.charms.length)
  expect(run.items.length).toBeLessThanOrEqual(MAX_ITEMS)
  expect(run.plays).toBeGreaterThanOrEqual(0)
  expect(run.discards).toBeGreaterThanOrEqual(0)
}

describe('the bot', () => {
  test('plays 300 seeded runs to their end without a refused move', () => {
    let won = 0
    for (let seed = 1; seed <= 300; seed++) {
      let run = newRun({ seed })
      let moves = 0
      while (run.stage !== 'won' && run.stage !== 'lost') {
        const action = botAction(run)
        const r = act(run, action)
        if ('error' in r) throw new Error(`seed ${String(seed)}: ${JSON.stringify(action)} refused: ${r.error}`)
        run = r.run
        checkShape(run)
        moves += 1
        if (moves > 3000) throw new Error(`seed ${String(seed)}: no end in sight`)
      }
      if (run.stage === 'won') won += 1
    }
    expect(won).toBeLessThan(300)
  }, 120_000)

  test('a room\'s short run ends at its last floor', () => {
    let run = newRun({ seed: 3, floors: 1 })
    while (run.stage !== 'won' && run.stage !== 'lost') {
      const r = act(run, botAction(run))
      if ('error' in r) throw new Error(r.error)
      run = r.run
    }
    expect(run.floor).toBe(1)
  })
})

import { describe, expect, test } from 'bun:test'
import { botPlay, type Kind, type Level, type Sight } from '../shared/domino'
import { partnerOf, type DominoState } from '../engine/games/domino/rules'
import { randomInt } from '../shared/random'
import { playOut, soloOptions, withSeed } from './helpers'

/** What the seat on turn sees, as the engine hands it to the computer. */
const sightOf = (s: DominoState): Sight => ({
  seat: s.turn,
  seats: s.seats.length,
  hand: s.hands[s.turn] ?? [],
  chain: s.chain,
  counts: s.hands.map((h) => h.length),
  boneyard: s.boneyard.length,
  lacks: s.lacks,
  partner: partnerOf(s, s.turn),
})

/** Matches seat 0 (played through this phone at `a`) wins against the computer at `b`, out of `games`. */
function wins(a: Level, b: Level, games: number, seed0: number, kind: Kind = 'draw', bots = 1): number {
  let won = 0
  for (let g = 0; g < games; g++) {
    const played = withSeed(seed0 + g, () =>
      playOut(soloOptions({ bots, level: b, rules: { kind, target: 100 } }), ['solo'], (s, _id, view) => {
        const p = botPlay(sightOf(s), view.can.play, a, randomInt)
        return { type: 'play', tile: p.tile, end: p.end }
      }),
    )
    if (played.state.places[0] === 0) won += 1
  }
  return won / games
}

describe('the computer', () => {
  test('medium beats easy, and hard beats medium, over hundreds of matches to 100', () => {
    expect(wins('medium', 'easy', 300, 1000)).toBeGreaterThan(0.6)
    expect(wins('hard', 'easy', 300, 2000)).toBeGreaterThan(0.7)
    expect(wins('hard', 'medium', 400, 3000)).toBeGreaterThan(0.65)
  }, 120_000)

  test('in a block game, and against three at a table of four', () => {
    expect(wins('hard', 'medium', 200, 8000, 'block')).toBeGreaterThan(0.55)
    // One seat in four wins a quarter of the time by luck alone.
    expect(wins('hard', 'medium', 150, 9000, 'draw', 3)).toBeGreaterThan(0.3)
  }, 120_000)
})

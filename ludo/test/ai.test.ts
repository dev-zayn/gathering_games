import { describe, expect, test } from 'bun:test'
import { botMove, type Level } from '../shared/ludo'
import { boardOf, type LudoState } from '../engine/games/ludo/rules'
import { choicesOf } from '../engine/games/ludo/moves'
import { randomInt } from '../shared/random'
import { playOut, soloOptions, withSeed } from './helpers'

/** Wins of `a` (seat 0, played through this phone) against `b` (the computer) over many two-player games. */
function wins(a: Level, b: Level, games: number, seed0: number): number {
  let won = 0
  for (let g = 0; g < games; g++) {
    const person = (s: LudoState) => {
      if (s.step === 'roll') return { type: 'roll' }
      const m = botMove(boardOf(s), s.turn, choicesOf(s), a, s.options.rules, randomInt)
      return { type: 'move', pawn: m.pawn }
    }
    const played = withSeed(seed0 + g, () => playOut(soloOptions({ bots: 1, level: b }), ['solo'], person))
    if (played.state.places[0] === 0) won += 1
  }
  return won / games
}

describe('the computer', () => {
  test('medium beats easy, and hard beats medium, more often than not', () => {
    const mediumVsEasy = wins('medium', 'easy', 160, 1000)
    const hardVsEasy = wins('hard', 'easy', 160, 2000)
    const hardVsMedium = wins('hard', 'medium', 200, 3000)
    expect(mediumVsEasy).toBeGreaterThan(0.7)
    expect(hardVsEasy).toBeGreaterThan(0.75)
    expect(hardVsMedium).toBeGreaterThan(0.55)
  }, 60_000)

  test('it only ever makes a legal move: every game above finished without a refusal', () => {
    // playOut throws on any refusal, the computer's included.
    const played = withSeed(42, () => playOut(soloOptions({ bots: 3, level: 'hard', rules: { blocks: true } }), ['solo']))
    expect(played.state.phase).toBe('over')
  })
})

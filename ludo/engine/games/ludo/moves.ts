// A turn's steps (RULES.md, "A turn", "The end"): the roll, the move, the turn passing,
// a player finishing or leaving, the game's end.

import { allHome, applyMove, distinctMoves, earnsRoll, legalMoves, moveOf, progressOf, type Move } from '../../../shared/ludo'
import { randomInt } from '../../../shared/random'
import { refuse, type Result } from '../../engine'
import { arm, boardOf, racing, say, type LudoState } from './rules'

/** The moves the roll waiting now allows, one per choice. */
export function choicesOf(s: LudoState): Move[] {
  if (s.phase !== 'play' || s.step !== 'move' || s.die === null) return []
  return distinctMoves(legalMoves(boardOf(s), s.turn, s.die, s.options.rules))
}

export function roll(s: LudoState, now: number, value = randomInt(6) + 1): Result<LudoState> {
  if (s.phase !== 'play') return refuse('انتهت اللعبة')
  if (s.step !== 'roll') return refuse('حرّك حجرًا أولًا')
  const seat = s.turn
  s.sixes = value === 6 ? s.sixes + 1 : 0
  s.dice[seat] = value
  say(s, { k: 'roll', seat, value, sixes: s.sixes }, now)
  if (s.sixes >= 3) {
    say(s, { k: 'pass', seat, why: 'sixes' }, now)
    nextTurn(s, now)
    return s
  }
  s.die = value
  s.step = 'move'
  const choices = choicesOf(s)
  const only = choices.length === 1 ? choices[0] : undefined
  if (choices.length === 0) {
    s.die = null
    s.step = 'roll'
    say(s, { k: 'pass', seat, why: 'none' }, now)
    nextTurn(s, now)
  } else if (only) move(s, only.pawn, now)
  else arm(s)
  return s
}

export function move(s: LudoState, pawn: number, now: number): Result<LudoState> {
  if (s.phase !== 'play') return refuse('انتهت اللعبة')
  if (s.step !== 'move' || s.die === null) return refuse('ارمِ النرد أولًا')
  const seat = s.turn
  const m = moveOf(boardOf(s), seat, pawn, s.die, s.options.rules)
  if (!m) return refuse('هذا الحجر لا يتحرك بهذه الرمية')
  const die = s.die
  s.pawns = applyMove(boardOf(s), seat, m)
  s.captures[seat] = (s.captures[seat] ?? 0) + m.captured.length
  s.die = null
  s.step = 'roll'
  const finished = allHome(s.pawns[seat] ?? [])
  const again = earnsRoll(die, m, s.options.rules) && !finished
  say(s, { k: 'move', seat, move: m, again }, now)
  if (finished) {
    s.places.push(seat)
    say(s, { k: 'done', seat, place: s.places.length }, now)
    if (!s.options.rules.playOn || racers(s).length <= 1) {
      end(s, now)
      return s
    }
  }
  if (again) {
    arm(s)
    return s
  }
  nextTurn(s, now)
  return s
}

/** The seats still racing. */
const racers = (s: LudoState): number[] => s.seats.flatMap((_, i) => (racing(s, i) ? [i] : []))

/** The turn passes clockwise to the next seat still racing. */
export function nextTurn(s: LudoState, now: number): void {
  const n = s.seats.length
  s.die = null
  s.step = 'roll'
  s.sixes = 0
  for (let k = 1; k <= n; k++) {
    const next = (s.turn + k) % n
    if (!racing(s, next)) continue
    s.turn = next
    s.turns[next] = (s.turns[next] ?? 0) + 1
    say(s, { k: 'turn', seat: next }, now)
    arm(s)
    return
  }
}

/** A player leaves the game: their pawns go, and the game ends with one left. */
export function leave(s: LudoState, seat: number, now: number): Result<LudoState> {
  if (s.phase !== 'play') return refuse('انتهت اللعبة')
  if (s.out[seat]) return refuse('خرجت من اللعبة')
  s.out[seat] = true
  say(s, { k: 'out', seat }, now)
  if (racers(s).length <= 1) {
    end(s, now)
    return s
  }
  if (s.turn === seat) nextTurn(s, now)
  return s
}

/** The places: who finished in order, then the racers by how far they have come, then who left. */
export function standings(s: LudoState): number[] {
  const rest = racers(s).sort((a, b) => progressOf(s.pawns[b] ?? []) - progressOf(s.pawns[a] ?? []))
  const gone = s.seats.flatMap((_, i) => (s.out[i] && !s.places.includes(i) ? [i] : []))
  return [...s.places, ...rest, ...gone]
}

export function end(s: LudoState, now: number): void {
  if (s.phase === 'over') return
  s.phase = 'over'
  s.places = standings(s)
  s.die = null
  s.deadline = null
  say(s, { k: 'over', places: [...s.places] }, now)
}

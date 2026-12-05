// A round's steps (RULES.md): the deal, a turn (with the draws and the knock it may
// take by itself), a tile laid, the round's end and its score, the next round, the match.

import {
  blocked,
  fullSet,
  handSize,
  openerOf,
  place,
  playsOf,
  sameTile,
  scoreRound,
  turned,
  endsOf,
  EMPTY_CHAIN,
  type Play,
  type Tile,
} from '../../../shared/domino'
import { shuffle } from '../../../shared/random'
import { refuse, type Result } from '../../engine'
import { arm, endBits, HISTORY_KEEP, isPerson, NEXT_MS, onePhone, say, teamsOn, type DominoState } from './rules'

/** The plays the seat on turn has. */
export function choicesOf(s: DominoState): Play[] {
  if (s.phase !== 'play') return []
  return playsOf(s.chain, s.hands[s.turn] ?? [], s.lead)
}

/** A round dealt: shuffled, a hand each, the rest the boneyard (put aside in a block game); its leader on turn. */
export function deal(s: DominoState, now: number): void {
  const n = s.seats.length
  const deck = shuffle(fullSet())
  const size = handSize(n, s.options.rules.kind)
  s.hands = s.seats.map(() => deck.splice(0, size))
  s.boneyard = s.options.rules.kind === 'draw' ? deck : []
  s.chain = EMPTY_CHAIN
  s.round += 1
  s.phase = 'play'
  s.passes = 0
  s.knocks = s.seats.map(() => false)
  s.lacks = s.seats.map(() => 0)
  s.ready = []
  s.nextAt = null
  s.result = null
  const opener = openerOf(s.hands, s.round === 1 ? null : (s.history.at(-1)?.winner ?? null))
  s.turn = opener.seat
  s.lead = opener.tile
  say(
    s,
    {
      k: 'deal',
      round: s.round,
      counts: s.hands.map((h) => h.length),
      boneyard: s.boneyard.length,
      hands: s.hands.map((h) => h.map((t): Tile => [t[0], t[1]])),
      leader: opener.seat,
      lead: opener.tile,
    },
    now,
  )
  beginTurn(s, now)
}

const stuck = (s: DominoState): boolean => blocked(s.chain, s.hands, s.boneyard.length, s.options.rules.kind)

/**
 * The seat on turn begins it. Nothing fits: it draws until something does (a draw game
 * with tiles left), else it knocks and the turn passes on. Nobody able to play or draw
 * ends the round blocked.
 */
export function beginTurn(s: DominoState, now: number): void {
  const n = s.seats.length
  for (let guard = 0; guard <= n; guard++) {
    const seat = s.turn
    const hand = s.hands[seat] ?? []
    say(s, { k: 'turn', seat }, now)
    let drew = false
    while (choicesOf(s).length === 0 && s.options.rules.kind === 'draw' && s.boneyard.length > 0) {
      const tile = s.boneyard.pop()
      if (!tile) break
      // It holds neither open number (whatever it draws now is unknown to the rest).
      if (!drew) s.lacks[seat] = endBits(s.chain)
      drew = true
      hand.push(tile)
      say(s, { k: 'draw', seat, tile: [tile[0], tile[1]] }, now)
    }
    if (choicesOf(s).length > 0) {
      arm(s)
      return
    }
    s.lacks[seat] = (s.lacks[seat] ?? 0) | endBits(s.chain)
    s.knocks[seat] = true
    s.passes += 1
    say(s, { k: 'pass', seat }, now)
    if (s.passes >= n || stuck(s)) {
      endRound(s, null, now)
      return
    }
    s.turn = (seat + 1) % n
  }
}

/** The seat on turn lays a tile from its hand on an end. */
export function play(s: DominoState, p: Play, now: number): Result<DominoState> {
  if (s.phase !== 'play') return refuse('الجولة انتهت')
  const seat = s.turn
  const hand = s.hands[seat] ?? []
  const tile = p.tile
  if (!tile.every((v) => Number.isInteger(v) && v >= 0 && v <= 6)) return refuse('اختر حجرًا')
  const i = hand.findIndex((t) => sameTile(t, tile))
  const held = hand[i]
  if (i < 0 || !held) return refuse('هذا الحجر ليس معك')
  const first = s.chain.first === null
  if (first && s.lead && !sameTile(held, s.lead)) return refuse(`افتح الجولة بالحجر ${String(s.lead[0])}|${String(s.lead[1])}`)
  const end = p.end === 'left' ? 'left' : 'right'
  const next = place(s.chain, held, end)
  if (!next) return refuse('هذا الحجر لا يركب على هذا الطرف')
  const open = endsOf(s.chain)
  const laid: Tile = first || !open ? [held[0], held[1]] : turned(held, open[end])
  s.chain = next
  hand.splice(i, 1)
  s.passes = 0
  s.knocks[seat] = false
  s.lead = null
  s.deadline = null
  say(s, { k: 'play', seat, tile: laid, end, first }, now)
  if (hand.length === 0) {
    endRound(s, seat, now)
    return s
  }
  // Nobody can play or draw: blocked, ended where it stands (the turn stays with who laid the last tile).
  if (stuck(s)) {
    endRound(s, null, now)
    return s
  }
  s.turn = (seat + 1) % s.seats.length
  beginTurn(s, now)
  return s
}

/** The round is over: its points to the winner (or their team), and the match decided or the next round waited for. */
export function endRound(s: DominoState, out: number | null, now: number): void {
  const teams = teamsOn(s)
  const result = scoreRound(s.hands, out, teams)
  const winner = result.winner
  if (winner !== null) {
    s.wins[winner] = (s.wins[winner] ?? 0) + 1
    s.scores = s.scores.map((v, seat) => (teams ? seat % 2 === winner % 2 : seat === winner) ? v + result.points : v)
  }
  s.result = result
  s.history = [...s.history, { winner, points: result.points }].slice(-HISTORY_KEEP)
  s.deadline = null
  s.lead = null
  say(s, { k: 'round', result, scores: [...s.scores] }, now)
  const target = s.options.rules.target
  if (target === 0 || s.scores.some((v) => v >= target)) {
    end(s, now)
    return
  }
  s.phase = 'round'
  s.ready = []
  s.nextAt = onePhone(s) ? null : s.busyUntil + NEXT_MS
}

/** A seat says it is ready for the next round; with every person here ready (or on one phone, at once), it is dealt. */
export function ready(s: DominoState, seat: number, now: number): Result<DominoState> {
  if (s.phase !== 'round') return refuse('الجولة لم تنته بعد')
  if (!s.ready.includes(seat)) s.ready = [...s.ready, seat]
  const waiting = s.seats.some((x, i) => isPerson(x.id) && s.away[x.id] === undefined && !s.ready.includes(i))
  if (onePhone(s) || !waiting) deal(s, now)
  return s
}

/** Each seat's standing: its score (its team's), then the fewest pips left in the last round. */
function keyOf(s: DominoState, seat: number): [number, number] {
  const pips = s.result?.pips ?? []
  const teams = teamsOn(s)
  const left = teams ? (pips[seat % 2] ?? 0) + (pips[(seat % 2) + 2] ?? 0) : (pips[seat] ?? 0)
  return [s.scores[seat] ?? 0, s.result ? left : 0]
}

/** The seats from the best to the worst, and each one's rank (ties share a rank). */
export function standings(s: DominoState): { places: number[]; ranks: number[] } {
  const keys = s.seats.map((_, seat) => keyOf(s, seat))
  const places = s.seats.map((_, i) => i).sort((a, b) => {
    const ka = keys[a] ?? [0, 0]
    const kb = keys[b] ?? [0, 0]
    return kb[0] - ka[0] || ka[1] - kb[1] || a - b
  })
  const ranks = Array<number>(s.seats.length).fill(0)
  places.forEach((seat, i) => {
    const prev = places[i - 1]
    const same = prev !== undefined && keys[prev]?.[0] === keys[seat]?.[0] && keys[prev]?.[1] === keys[seat]?.[1]
    ranks[seat] = same ? (ranks[prev] ?? i + 1) : i + 1
  })
  return { places, ranks }
}

export function end(s: DominoState, now: number): void {
  if (s.phase === 'over') return
  s.phase = 'over'
  s.places = standings(s).places
  s.deadline = null
  s.nextAt = null
  say(s, { k: 'over', places: [...s.places] }, now)
}

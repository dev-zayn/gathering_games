// One function a move. Each checks it is allowed, changes the state and says
// what happened (`say`), so every phone can play it.

import { legalMoves, material, parseFen, play, repetitionKey, status, toFen } from '../../../shared/chess'
import type { Move, Side } from '../../../shared/chess/types'
import { refuse, type Result } from '../../engine'
import { startFor, stopFor, flagFall } from './clock'
import { AWAY_CLAIM_MS, BOT_ID, end, fenOf, idOf, other, say, turnOf, type ChessState } from './rules'

/** How long the computer seems to think before it moves, after the screens have caught up, ms. */
const BOT_PAUSE = { easy: 700, medium: 500, hard: 300 } as const

/** A legal move played: the clock, the board, the event, and whatever it ends. */
export function playMove(s: ChessState, m: Move, now: number): void {
  const mover = m.color
  if (!stopFor(s, mover, now)) {
    flagFall(s, now)
    return
  }
  const next = play(parseFen(fenOf(s)), m)
  s.fens.push(toFen(next))
  s.keys.push(repetitionKey(next))
  s.moves.push({ uci: m.uci, san: m.san, from: m.from, to: m.to })
  say(
    s,
    {
      k: 'move',
      ply: s.moves.length,
      by: mover,
      uci: m.uci,
      san: m.san,
      from: m.from,
      to: m.to,
      piece: m.piece,
      ...(m.captured ? { captured: m.captured } : {}),
      ...(m.promotion ? { promotion: m.promotion } : {}),
      ...(m.castle ? { castle: m.castle } : {}),
      ...(m.enPassant ? { ep: true as const } : {}),
      ...(m.check ? { check: true as const } : {}),
      ...(m.mate ? { mate: true as const } : {}),
    },
    now,
  )
  // An offer answered with a move is turned down; one the mover made still stands.
  if (s.offer && s.offer !== mover) {
    say(s, { k: 'offerOff', by: s.offer, how: 'lapsed' }, now)
    s.offer = null
  }
  const st = status(next)
  const key = s.keys[s.keys.length - 1]
  if (st === 'mate') end(s, mover, 'mate', now)
  else if (st === 'stalemate') end(s, null, 'stalemate', now)
  else if (st === 'material') end(s, null, 'material', now)
  else if (st === 'fifty') end(s, null, 'fifty', now)
  else if (s.keys.filter((k) => k === key).length >= 3) end(s, null, 'repetition', now)
  if (s.phase !== 'play') return
  startFor(s, now)
  s.botAt = s.bot ? Math.max(now, s.busyUntil) + BOT_PAUSE[s.bot] : 0
}

export function moveBy(s: ChessState, side: Side, uci: unknown, now: number): Result<ChessState> {
  if (turnOf(s) !== side) return refuse('مو دورك')
  if (typeof uci !== 'string') return refuse('نقلة مو مفهومة')
  const m = legalMoves(parseFen(fenOf(s))).find((x) => x.uci === uci)
  if (!m) return refuse('هالنقلة ما تصير')
  playMove(s, m, now)
  return s
}

/** A draw offered. Against the computer it answers at once: yes only when it is behind. */
export function offer(s: ChessState, side: Side, now: number): Result<ChessState> {
  if (s.offer) return refuse('أكو عرض تعادل على الطاولة')
  if (s.options.local) {
    end(s, null, 'agreed', now)
    return s
  }
  s.offer = side
  say(s, { k: 'offer', by: side }, now)
  if (s.bot) {
    const bot = other(side)
    const m = material(parseFen(fenOf(s)))
    const lead = bot === 'w' ? m.w - m.b : m.b - m.w
    if (lead <= -2) end(s, null, 'agreed', now)
    else {
      say(s, { k: 'offerOff', by: side, how: 'declined' }, now)
      s.offer = null
    }
  }
  return s
}

export function answer(s: ChessState, side: Side, yes: boolean, now: number): Result<ChessState> {
  if (!s.offer || s.offer === side) return refuse('ماكو عرض تعادل')
  if (yes) end(s, null, 'agreed', now)
  else {
    say(s, { k: 'offerOff', by: s.offer, how: 'declined' }, now)
    s.offer = null
  }
  return s
}

/**
 * How many plies a take-back would remove: back to the player's own move. Against the
 * computer that is its reply and the player's move before it; two on one phone, one.
 * Not after a resignation, a flag or a claim: those were chosen, not played.
 */
export function undoPlies(s: ChessState): number {
  if (!s.bot && !s.options.local) return 0
  if (s.result && !['mate', 'stalemate', 'repetition', 'fifty', 'material'].includes(s.result.why)) return 0
  if (s.options.local) return s.moves.length > 0 ? 1 : 0
  const human: Side = idOf(s, 'w') === BOT_ID ? 'b' : 'w'
  const plies = turnOf(s) === human ? 2 : 1
  if (s.moves.length < plies) return 0
  // Back to a position where the player is to move.
  const back = s.fens[s.fens.length - 1 - plies] ?? ''
  return back.split(' ')[1] === human ? plies : 0
}

export function undo(s: ChessState, now: number): Result<ChessState> {
  const plies = undoPlies(s)
  if (plies === 0) return refuse('ماكو نقلة ترجعها')
  s.fens.splice(s.fens.length - plies, plies)
  s.keys.splice(s.keys.length - plies, plies)
  s.moves.splice(s.moves.length - plies, plies)
  s.phase = 'play'
  s.result = null
  s.offer = null
  const last = s.moves[s.moves.length - 1]
  say(s, { k: 'undo', plies, fen: fenOf(s), last: last ? { from: last.from, to: last.to } : null }, now)
  if (s.clock) s.clock.since = null
  startFor(s, now)
  s.botAt = s.bot ? Math.max(now, s.busyUntil) + BOT_PAUSE[s.bot] : 0
  return s
}

/** The other side's phone has been gone long enough: the game is this side's. */
export function claim(s: ChessState, side: Side, now: number): Result<ChessState> {
  const gone = s.away[idOf(s, other(side))]
  if (gone === undefined || now - gone < AWAY_CLAIM_MS) return refuse('خلّي ننتظره شوية')
  end(s, side, 'away', now)
  return s
}

// What one phone is shown: the board as it stands, the clocks, what it may do.
// Nothing in chess is secret, so every phone's view differs only in `you` and `can`.

import { CLOCKS, type Can, type ChessView, type PlayerView } from '../../../shared/protocol'
import type { Side } from '../../../shared/chess/types'
import { BOTS, SIDE_NAMES } from '../../../shared/data/bots'
import type { Ctx } from '../../engine'
import { undoPlies } from './moves'
import { AWAY_CLAIM_MS, BOT_ID, fenOf, idOf, isHuman, other, turnOf, type ChessState } from './rules'

/** The side this id plays; two on one phone, the phone plays whichever is to move. */
export function actorSide(s: ChessState, id: string): Side | null {
  if (s.options.local && id === s.white) return turnOf(s)
  return id === s.white ? 'w' : id === s.black ? 'b' : null
}

function playerOf(s: ChessState, side: Side, now: number): PlayerView {
  const id = idOf(s, side)
  const gone = s.away[id]
  return {
    id,
    name: s.options.local ? SIDE_NAMES[side] : id === BOT_ID && s.bot ? BOTS[s.bot].name : (s.names[id] ?? '؟'),
    side,
    ...(id === BOT_ID && s.bot ? { bot: s.bot } : {}),
    ...(gone !== undefined && now >= gone ? { away: true } : {}),
  }
}

function canOf(s: ChessState, id: string, now: number): Can {
  const side = actorSide(s, id)
  const live = s.phase === 'play' && side !== null
  const room = !s.bot && !s.options.local
  const foe = side ? idOf(s, other(side)) : null
  const gone = foe ? s.away[foe] : undefined
  return {
    move: live && turnOf(s) === side,
    resign: live,
    offer: live && s.offer === null && (room || !!s.bot || s.options.local) && s.moves.length >= 2,
    answer: live && s.offer !== null && s.offer !== side,
    undo: side !== null && undoPlies(s) > 0,
    claim: live && room && gone !== undefined && now - gone >= AWAY_CLAIM_MS,
  }
}

export function viewOf(s: ChessState, ctx: Ctx, id: string): { view: ChessView; yourTurn: string | null } {
  const can = canOf(s, id, ctx.now)
  const turn = turnOf(s)
  const last = s.moves[s.moves.length - 1]
  const c = s.clock
  const view: ChessView = {
    game: 'chess',
    phase: s.phase,
    options: s.options,
    players: [playerOf(s, 'w', ctx.now), playerOf(s, 'b', ctx.now)],
    you: s.options.local && id === s.white ? 'both' : actorSide(s, id),
    fen: fenOf(s),
    turn,
    sans: s.moves.map((m) => m.san),
    last: last ? { from: last.from, to: last.to } : null,
    clock: c ? { w: c.w, b: c.b, inc: CLOCKS[s.options.clock].inc, running: c.since !== null ? turn : null, since: c.since ?? 0 } : null,
    offer: s.offer,
    result: s.result,
    can,
    log: s.log,
    busyUntil: s.busyUntil,
  }
  // The bell rings for a move only in a room: alone or passing the phone, the board says it.
  const room = !s.bot && !s.options.local && isHuman(id)
  const yourTurn = can.answer ? 'عرضوا عليك تعادل' : room && can.move ? 'دورك' : null
  return { view, yourTurn }
}

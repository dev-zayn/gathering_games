import type { LudoView, SeatView } from '../../../shared/protocol'
import type { Ctx } from '../../engine'
import { choicesOf } from './moves'
import { isPerson, onePhone, type LudoState } from './rules'

/** The seats a phone plays: its own, and on one phone the people passing it. */
export function seatsOf(s: LudoState, viewer: string): number[] {
  const owner = s.seats[0]?.id
  return s.seats.flatMap((seat, i) => (seat.id === viewer || (seat.local && onePhone(s) && viewer === owner) ? [i] : []))
}

function seatView(s: LudoState, ctx: Ctx, i: number): SeatView {
  const seat = s.seats[i]
  const id = seat?.id ?? ''
  const place = s.places.indexOf(i)
  return {
    id,
    name: isPerson(id) ? (s.names[id] ?? ctx.names[id] ?? '؟') : '',
    colour: seat?.colour ?? 0,
    bot: seat?.bot ?? null,
    local: seat?.local ?? false,
    connected: !isPerson(id) || onePhone(s) || ctx.connected.has(id),
    place: place >= 0 && (s.phase === 'over' || place < s.places.length) ? place + 1 : null,
    out: s.out[i] ?? false,
    turns: s.turns[i] ?? 0,
    captures: s.captures[i] ?? 0,
  }
}

export function viewOf(s: LudoState, ctx: Ctx, viewer: string): LudoView {
  const mine = seatsOf(s, viewer)
  const own = s.seats.findIndex((seat) => seat.id === viewer)
  const onTurn = s.phase === 'play' && mine.includes(s.turn)
  return {
    game: 'ludo',
    phase: s.phase,
    options: s.options,
    you: own >= 0 ? own : null,
    mine,
    seats: s.seats.map((_, i) => seatView(s, ctx, i)),
    pawns: s.pawns,
    turn: s.turn,
    step: s.step,
    die: s.die,
    dice: s.dice,
    sixes: s.sixes,
    deadline: s.deadline,
    places: s.places,
    can: {
      roll: onTurn && s.step === 'roll',
      move: onTurn ? choicesOf(s).map((m) => m.pawn) : [],
      resign: own >= 0 && !onePhone(s) && s.phase === 'play' && !s.out[own] && !s.places.includes(own),
    },
    log: s.log,
    busyUntil: s.busyUntil,
  }
}

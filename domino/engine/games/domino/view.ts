import { BOT_NAMES, type Tile } from '../../../shared/domino'
import type { DominoEvent, DominoView, SeatView } from '../../../shared/protocol'
import type { Ctx } from '../../engine'
import { choicesOf, standings } from './moves'
import { BOT_PREFIX, isPerson, LOCAL_PREFIX, onePhone, teamsOn, type DominoState } from './rules'

/** The seats a phone plays: its own, and on one phone the people passing it. */
export function seatsOf(s: DominoState, viewer: string): number[] {
  const owner = s.seats[0]?.id
  return s.seats.flatMap((seat, i) => (seat.id === viewer || (seat.local && onePhone(s) && viewer === owner) ? [i] : []))
}

/**
 * A seat's name: its player's; the computer's own; «اللاعب ٢» for a friend passing the phone.
 * Passed round, a phone's owner without a name of their own («أنت», outside گعدة) is «اللاعب ١».
 */
export function nameOf(s: DominoState, ctx: Ctx, seat: number): string {
  const id = s.seats[seat]?.id ?? ''
  if (id.startsWith(BOT_PREFIX)) return BOT_NAMES[(Number(id.slice(BOT_PREFIX.length)) || 1) - 1] ?? 'الكمبيوتر'
  if (id.startsWith(LOCAL_PREFIX)) return `اللاعب ${String(seat + 1)}`
  const name = s.names[id] ?? ctx.names[id] ?? '؟'
  return name === 'أنت' && s.options.local > 0 ? `اللاعب ${String(seat + 1)}` : name
}

const copy = (h: readonly Tile[]): Tile[] => h.map((t): Tile => [t[0], t[1]])

/** An event as a phone may see it: the tiles in other hands taken out. */
export function redact(e: DominoEvent, mine: readonly number[]): DominoEvent {
  if (e.k === 'deal') return { ...e, hands: e.hands.map((h, i) => (h && mine.includes(i) ? copy(h) : null)) }
  if (e.k === 'draw') return mine.includes(e.seat) ? e : { ...e, tile: null }
  return e
}

function seatView(s: DominoState, ctx: Ctx, i: number, ranks: number[] | null): SeatView {
  const seat = s.seats[i]
  const id = seat?.id ?? ''
  return {
    id,
    name: nameOf(s, ctx, i),
    bot: seat?.bot ?? null,
    local: seat?.local ?? false,
    connected: !isPerson(id) || onePhone(s) || ctx.connected.has(id),
    team: teamsOn(s) ? i % 2 : null,
    wins: s.wins[i] ?? 0,
    place: ranks ? (ranks[i] ?? null) : null,
  }
}

export function viewOf(s: DominoState, ctx: Ctx, viewer: string): DominoView {
  const mine = seatsOf(s, viewer)
  const own = s.seats.findIndex((seat) => seat.id === viewer)
  const onTurn = s.phase === 'play' && mine.includes(s.turn)
  const ranks = s.phase === 'over' ? standings(s).ranks : null
  const readyFor = onePhone(s) ? mine.length > 0 : own >= 0 && !s.ready.includes(own)
  return {
    game: 'domino',
    phase: s.phase,
    options: s.options,
    you: own >= 0 ? own : null,
    mine,
    seats: s.seats.map((_, i) => seatView(s, ctx, i, ranks)),
    round: s.round,
    chain: s.chain,
    hands: s.hands.map((h, i) => (mine.includes(i) ? copy(h) : null)),
    counts: s.hands.map((h) => h.length),
    boneyard: s.boneyard.length,
    turn: s.turn,
    lead: s.lead,
    knocks: s.knocks,
    scores: s.scores,
    result: s.result,
    history: s.history,
    ready: s.ready,
    nextAt: s.nextAt,
    deadline: s.deadline,
    places: s.places,
    can: {
      play: onTurn ? choicesOf(s) : [],
      next: s.phase === 'round' && readyFor,
    },
    log: s.log.map((l) => ({ n: l.n, e: redact(l.e, mine) })),
    busyUntil: s.busyUntil,
  }
}

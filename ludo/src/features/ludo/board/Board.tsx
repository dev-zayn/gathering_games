import { HOME } from '@shared/ludo'
import type { LudoView } from '@shared/protocol'
import type { Shown } from '@shared/shown'
import { BoardPrint } from '../art'
import { Targets, type Target } from './Targets'
import { Token } from './Token'
import { tokensOf } from './layout'

interface Props {
  view: LudoView
  shown: Shown
  turns: number
  /** This phone may move now: the theatre has caught up and the roll waits on it. */
  live: boolean
  onPick: (pawn: number) => void
}

/**
 * The board on its wooden rim: the printed card, where each choice lands, and the pawns as
 * this phone is showing them. Turned so this phone's colour sits at the bottom left.
 */
export function Board({ view, shown, turns, live, onPick }: Props) {
  const seats = view.seats.map((s, i) => ({ colour: s.colour, pawns: shown.pawns[i] ?? [], out: shown.out[i] ?? false }))
  const tokens = tokensOf(seats, turns)
  const seat = view.turn
  const mine = live ? (view.pawns[seat] ?? []) : []
  const colour = view.seats[seat]?.colour ?? 0
  const die = view.die ?? 0
  /** The choice a pawn of the seat on turn makes: the listed pawn standing where it stands. */
  const choiceOf = (p: number): number | null => view.can.move.find((q) => mine[q] === p) ?? null
  const targets: Target[] = live
    ? view.can.move.flatMap((q) => {
        const p = mine[q]
        if (p === undefined) return []
        return [{ colour, pawn: q, progress: p < 0 ? 0 : Math.min(HOME, p + die) }]
      })
    : []
  return (
    <div data-board dir="ltr" className="relative aspect-square w-full rounded-card border-3 border-lapis-deep bg-lapis p-1.5 shadow-court">
      <div className="relative size-full overflow-visible rounded-sm">
        <BoardPrint turns={turns} />
        <Targets targets={targets} turns={turns} />
        {tokens.map((t) => (
          <Token key={`${String(t.seat)}-${String(t.pawn)}`} token={t} pick={live && t.seat === seat ? choiceOf(t.progress) : null} onPick={onPick} />
        ))}
      </div>
    </div>
  )
}

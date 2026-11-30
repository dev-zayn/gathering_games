import { WifiOff } from 'lucide-react'
import type { PieceType, Side } from '@shared/chess/types'
import type { ChessView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { PieceArt } from '../art/pieces'
import { useShown } from '../board/shown-store'
import { capturedOf } from '../lib/captured'
import { playerOn } from '../lib/players'
import { ClockFace } from './ClockFace'

interface Props {
  view: ChessView
  side: Side
  now: number
  /** This phone plays this side. */
  mine: boolean
}

const AVATAR: Record<'easy' | 'medium' | 'hard' | 'human', PieceType> = { easy: 'p', medium: 'n', hard: 'q', human: 'k' }

/** One side at the table: who, what they have taken, their clock; lit while it is their move. */
export function PlayerPlate({ view, side, now, mine }: Props) {
  const shown = useShown()
  const p = playerOn(view, side)
  const { by, lead } = capturedOf(shown.pieces)
  const live = view.phase === 'play' && !shown.over
  const turn = live && shown.turn === side
  const c = view.clock
  const ms = c ? c[side] - (c.running === side ? Math.max(0, now - c.since) : 0) : 0
  const taken = by[side]
  return (
    <div
      className={cn(
        'flex h-14 items-center gap-2.5 rounded-card border-2 px-2 transition-colors duration-300',
        turn ? 'border-turquoise bg-turquoise-soft shadow-key' : 'border-hairline bg-velvet-deep/70',
      )}
    >
      <span className={cn('grid size-11 shrink-0 place-items-center rounded-full border-2 bg-square-light shadow-key', turn ? 'border-turquoise-lit' : 'border-gold-deep')}>
        <PieceArt type={AVATAR[p?.bot ?? 'human']} color={side} className="size-9" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="flex min-w-0 items-center gap-1.5">
          <span className="truncate font-decree text-17 leading-tight text-ink">{mine && view.you !== 'both' ? 'إنت' : (p?.name ?? '')}</span>
          {p?.bot && turn && <span className="shrink-0 animate-breathe text-12 font-semibold text-turquoise-lit">يفكّر…</span>}
          {p?.away && (
            <span className="flex shrink-0 items-center gap-1 text-11 font-semibold text-crimson-lit">
              <WifiOff className="size-3" />
              طلع
            </span>
          )}
        </p>
        <p dir="ltr" className="flex h-5 min-w-0 items-center justify-end overflow-hidden">
          {lead[side] > 0 && <span className="me-1 text-12 font-bold text-gold-lit">{`+${String(lead[side])}`}</span>}
          {taken.map((t, i) => (
            <PieceArt key={`${t}-${String(i)}`} type={t} color={side === 'w' ? 'b' : 'w'} className="-ms-1.5 size-5 first:ms-0" />
          ))}
        </p>
      </div>
      {c && <ClockFace ms={ms} running={live && c.running === side} mine={mine} />}
    </div>
  )
}

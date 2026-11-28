import type { ReactNode } from 'react'
import type { RoomView } from '@shared/protocol'
import { Marquee } from '@/components/game/Marquee'
import { Tag } from '@/components/game/Tag'
import { PixelTag } from '@/components/game/PixelTag'
import { viewOf } from '@/features/room/hooks/use-room'
import { modeOf } from '../data/modes'
import { useHostNow } from '../hooks/use-host-now'
import { useSpot } from '../hooks/use-spot'
import type { BoardProps } from '../lib/board'
import { CatchLine } from './CatchLine'
import { CountdownCover } from './CountdownCover'
import { DealNote } from './DealNote'
import { FaceOffBoard } from './FaceOffBoard'
import { FreezeCover } from './FreezeCover'
import { PairBoard } from './PairBoard'
import { SpotOver } from './SpotOver'
import { SpotStandings } from './SpotStandings'
import { TripletBoard } from './TripletBoard'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
  /** The room's own keys, at the marquee's end (the connection, the host's end, the way out). */
  aside?: ReactNode
}

/** لگطها on the table: the mini-game on the marquee, the latest catch, the cards, who leads. */
export function SpotRoom({ room, isHost, clockOffset, aside }: Props) {
  const view = viewOf(room, 'spot-it')
  const { spot, shakeOf } = useSpot(clockOffset)
  // Wake for every card that turns up, and for a freeze thawing.
  const deadlines = view
    ? [view.center?.at, view.mine?.at, ...view.seats.map((s) => s.top?.at), ...view.seats.map((s) => s.frozenUntil), ...view.grid.map((c) => c.at), view.frozenUntil].filter(
        (t): t is number => t !== undefined,
      )
    : []
  const now = useHostNow(clockOffset, deadlines)
  if (!view) return null

  const mode = modeOf(view.mode)
  const frozen = view.frozenUntil > now
  const board: BoardProps = { view, now, canTap: view.dealt && view.phase === 'play' && !frozen, spot, shakeOf }
  const counter =
    view.deals > 0 ? `الدور ${String(view.deal)}/${String(view.deals)}` : view.mode === 'well' ? null : `الكوم ${String(view.deck)}`

  return (
    <div className="flex flex-1 flex-col gap-3">
      <Marquee>
        <div className="flex min-w-0 flex-col">
          <PixelTag className="text-coin">{mode.code}</PixelTag>
          <span className="truncate font-display text-17 font-extrabold glow-text">{mode.title}</span>
        </div>
        {counter && <Tag tone="neon">{counter}</Tag>}
        <span className="ms-auto flex items-center gap-2">{aside}</span>
      </Marquee>

      {view.phase === 'over' ? (
        <SpotOver view={view} isHost={isHost} />
      ) : (
        <>
          <CatchLine view={view} />
          <div className="relative">
            {view.mode === 'tower' || view.mode === 'well' ? (
              <PairBoard {...board} />
            ) : view.mode === 'triplet' ? (
              <TripletBoard {...board} />
            ) : (
              <FaceOffBoard {...board} />
            )}
            {view.phase === 'countdown' && (
              <CountdownCover until={view.until} clockOffset={clockOffset}>
                <DealNote view={view} />
              </CountdownCover>
            )}
            {view.phase === 'play' && frozen && <FreezeCover until={view.frozenUntil} clockOffset={clockOffset} />}
          </div>
          {!view.dealt && <p className="text-center text-13 text-ink-faint">دخلت بعد التوزيع: تفرّج هالجولة، وبالجاية تلعب.</p>}
        </>
      )}

      <SpotStandings view={view} />
    </div>
  )
}

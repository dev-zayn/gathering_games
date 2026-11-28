import type { ReactNode } from 'react'
import type { RoomView } from '@shared/protocol'
import { Awning } from '@/components/souq/Awning'
import { Tag } from '@/components/souq/Tag'
import { TinSign } from '@/components/souq/TinSign'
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
  /** The room's own keys, at the awning's end (the connection, the way out). */
  aside?: ReactNode
}

/** لگطها on the stall: the mini-game's sign on the awning, the latest catch, the trays, who leads. */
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
      <Awning>
        <TinSign className="min-w-0 -rotate-2 text-24">
          <span className="truncate">{mode.title}</span>
        </TinSign>
        {counter && <Tag className="rotate-2">{counter}</Tag>}
        <span className="ms-auto flex items-center gap-2">{aside}</span>
      </Awning>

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
          {!view.dealt && <p className="text-center text-14 text-ink-soft">دخلت بعد التوزيع: تفرّج هالجولة، وبالجاية تلعب.</p>}
        </>
      )}

      <SpotStandings view={view} />
    </div>
  )
}

import type { ReactNode } from 'react'
import type { RoomView } from '@shared/protocol'
import { viewOf } from '@/features/room/hooks/use-room'
import { realtime } from '@/lib/realtime/connection'
import { Spotlights } from '../art/Spotlights'
import { OverScreen } from './OverScreen'
import { PlayBar } from './PlayBar'
import { RevealScreen } from './RevealScreen'
import { VotedScreen } from './VotedScreen'
import { VoteScreen } from './VoteScreen'

interface Props {
  room: RoomView
  isHost: boolean
  /** The room's own keys, at the bar's end. */
  aside?: ReactNode
}

/**
 * منو أكثر واحد؟ on the show's stage: the bar, then one screen a moment of a
 * card (the vote, the wait, the crowning), and the champion's at the round's
 * end. The spotlights swing while a crown is being given.
 */
export function ShowRoom({ room, isHost, aside }: Props) {
  const view = viewOf(room, 'most-likely')
  if (!view) return null
  const act = realtime.act
  const key = `${view.phase}-${String(view.card)}-${view.prompt}`

  const screen =
    view.phase === 'over' ? (
      <OverScreen view={view} room={room} isHost={isHost} onFinish={() => void realtime.finish()} />
    ) : view.phase === 'reveal' ? (
      <RevealScreen key={key} view={view} room={room} isHost={isHost} onNext={() => { act({ type: 'next' }) }} />
    ) : view.voted ? (
      <VotedScreen key={key} view={view} />
    ) : (
      <VoteScreen key={key} view={view} room={room} onVote={(target) => { act({ type: 'vote', target }) }} />
    )

  return (
    <div className="relative flex min-h-dvh flex-1 flex-col sm:min-h-0">
      {view.phase !== 'voting' && <Spotlights />}
      <PlayBar view={view} room={room} aside={aside} />
      {screen}
    </div>
  )
}

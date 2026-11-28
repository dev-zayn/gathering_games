import type { ReactNode } from 'react'
import type { RoomView } from '@shared/protocol'
import { viewOf } from '@/features/room/hooks/use-room'
import { realtime } from '@/lib/realtime/connection'
import { DawnScreen } from './news/DawnScreen'
import { VerdictScreen } from './news/VerdictScreen'
import { OverScreen } from './over/OverScreen'
import { DoneScreen } from './pick/DoneScreen'
import { GhostScreen } from './pick/GhostScreen'
import { PickScreen } from './pick/PickScreen'
import { PlayBar } from './PlayBar'
import { RevealScreen } from './reveal/RevealScreen'
import { Scene } from './Scene'

interface Props {
  room: RoomView
  isHost: boolean
  /** The room's own keys, at the bar's end. */
  aside?: ReactNode
}

/**
 * المافيا online: the phone is the narrator. The city behind (rain by night,
 * a smoky dawn by day), the bar with the hour and the role's peek, and one
 * screen for this phase.
 */
export function MafiaRoom({ room, isHost, aside }: Props) {
  const view = viewOf(room, 'mafia')
  if (!view) return null
  const act = realtime.act
  const key = `${view.phase}-${String(view.night)}`

  const screen = (() => {
    switch (view.phase) {
      case 'reveal':
        return <RevealScreen view={view} onSeen={() => { act({ type: 'seen' }) }} />
      case 'night':
      case 'day': {
        if (!view.alive) return <GhostScreen key={key} view={view} room={room} />
        if (view.acted) return <DoneScreen key={key} view={view} room={room} />
        const type = view.phase
        return <PickScreen key={key} view={view} room={room} onPick={(target) => { act({ type, target }) }} />
      }
      case 'dawn':
        return <DawnScreen key={key} view={view} room={room} isHost={isHost} onNext={() => { act({ type: 'continue' }) }} />
      case 'verdict':
        return <VerdictScreen key={key} view={view} room={room} isHost={isHost} onNext={() => { act({ type: 'continue' }) }} />
      case 'over':
        return <OverScreen view={view} room={room} isHost={isHost} onFinish={() => void realtime.finish()} />
    }
  })()

  return (
    <div className="relative flex min-h-dvh flex-1 flex-col sm:min-h-0">
      <Scene phase={view.phase} />
      <PlayBar view={view} aside={aside} />
      {screen}
    </div>
  )
}

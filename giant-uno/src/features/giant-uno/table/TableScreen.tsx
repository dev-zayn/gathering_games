import { useState, type ReactNode } from 'react'
import { COLOR_NAMES, HOUSE_RULES } from '@shared/data/deck'
import type { RoomView, UnoCard, UnoView } from '@shared/protocol'
import { viewOf } from '@/features/room/hooks/use-room'
import { realtime } from '@/lib/realtime/connection'
import { HandOver } from '../end/HandOver'
import { FlightLayer } from '../fx/FlightLayer'
import { useDrawFlights } from '../fx/use-draw-flights'
import { usePlayOrigin } from '../fx/use-play-origin'
import { useHostNow } from '../hooks/use-host-now'
import { ChallengePanel } from './ChallengePanel'
import { ColorWheel } from './ColorWheel'
import { Dock } from './Dock'
import { EventLine } from './EventLine'
import { HandFan } from './HandFan'
import { SeatRow } from './SeatRow'
import { ShownHand } from './ShownHand'
import { TableBar } from './TableBar'
import { TableMiddle } from './TableMiddle'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
  /** Against the computer, on this phone alone. */
  solo?: boolean
  /** The room's own keys, at the table bar's end (the connection, the host's end, the way out). */
  aside?: ReactNode
}

const act = (action: Record<string, unknown>) => {
  realtime.act(action)
}

/**
 * بقت وحدة! at the table: everyone else round the top, the deck and the pile
 * in the middle, what just happened, and your hand fanned at the bottom with
 * the keys you have now over it. A wild's colour and a Draw Four rise from
 * the bottom as panels.
 */
export function TableScreen({ room, isHost, clockOffset, solo = false, aside }: Props) {
  const view = viewOf(room, 'giant-uno')
  const now = useHostNow(clockOffset)
  const [picked, setPicked] = useState<number | null>(null)
  if (!view) return null
  const secs = Math.max(0, Math.ceil((view.until - now) / 1000))
  if (view.phase === 'between' || view.phase === 'over') return <HandOver view={view} isHost={isHost} secs={secs} solo={solo} aside={aside} />
  return <Table view={view} you={room.you} secs={secs} picked={picked} setPicked={setPicked} aside={aside} />
}

interface TableProps {
  view: UnoView
  you: string
  secs: number
  picked: number | null
  setPicked: (id: number | null) => void
  aside?: ReactNode
}

function Table({ view, you, secs, picked, setPicked, aside }: TableProps) {
  const origin = usePlayOrigin(view)
  useDrawFlights(view)
  const yours = view.dealt && view.turn === you
  const playing = yours && view.phase === 'play'
  // A wild waiting for its colour; gone once the move has passed.
  const wild = picked !== null && view.playable.includes(picked) ? view.hand.find((c) => c.id === picked) : undefined
  const swap = wild?.kind === 'custom' && view.options.house === 'swap'
  const bluff = wild?.kind === 'wild4' && view.hand.some((c) => c.color === view.color)

  const pick = (card: UnoCard) => {
    if (card.color === null) {
      setPicked(card.id)
      return
    }
    setPicked(null)
    act({ type: 'play', card: card.id })
  }

  return (
    <div className="flex flex-1 flex-col px-3 pb-safe-3">
      <TableBar view={view} aside={aside} />
      <SeatRow
        view={view}
        secs={secs}
        onCatch={(who) => {
          act({ type: 'catch', who })
        }}
      />
      <TableMiddle
        view={view}
        origin={origin}
        canDraw={playing && view.drawn === null && !wild}
        onDraw={() => {
          act({ type: 'draw' })
        }}
      />
      <EventLine view={view} />
      <div className="mt-auto flex flex-col gap-1 pt-2">
        {view.dealt ? (
          <>
            <Dock view={view} yours={playing} secs={secs} act={act} />
            <HandFan view={view} yours={playing} picked={wild ? wild.id : null} onPick={pick} />
          </>
        ) : (
          <p className="text-center text-14 text-chalk-soft">دخلت بعد التوزيع: تفرّج هاليد، وبالجولة الجاية تلعب.</p>
        )}
      </div>

      {view.shown && <ShownHand shown={view.shown} />}
      {view.challenge ? (
        <ChallengePanel by={view.challenge.by} over={view.challenge.over} secs={secs} act={act} />
      ) : yours && view.phase === 'color' ? (
        <ColorWheel
          title="أول ورقة جوكر: اختار اللون"
          onPick={(color) => {
            act({ type: 'color', color })
          }}
        />
      ) : wild ? (
        <ColorWheel
          title={wild.kind === 'custom' ? HOUSE_RULES[view.options.house].title : 'اختار اللون'}
          note={bluff ? `عندك ${COLOR_NAMES[view.color]}: إذا تحدّاك اللي بعدك تسحب إنت 4.` : null}
          targets={swap ? view.seats.filter((s) => !s.you) : null}
          onPick={(color, target) => {
            setPicked(null)
            act({ type: 'play', card: wild.id, color, target })
          }}
          onCancel={() => {
            setPicked(null)
          }}
        />
      ) : null}
      <FlightLayer />
    </div>
  )
}

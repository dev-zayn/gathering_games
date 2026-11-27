import type { SalfaView } from '@shared/protocol'
import { realtime } from '@/lib/realtime/connection'
import { haptic } from '@/lib/miniapp'
import { Rug, TeaTray } from '../art'
import { seatOrder } from '../lib/players'
import { CategorySign } from './CategorySign'
import { layout } from './geometry'
import { moodOf } from './mood'
import { pickStore, usePick, voteKey } from './pick-store'
import { Seat } from './Seat'
import { useBox } from './use-box'
import { useShown } from './shown-store'
import { useBusy } from '../fx/busy-store'

interface Props {
  view: SalfaView
  me: string
}

/**
 * The room from above: the rug, the tea tray with the hand's category, and the
 * cushions round it in the order of play, this phone's at the bottom. Drawn
 * from what the theatre has shown, never ahead of it. In the vote a seat is a key.
 */
export function Stage({ view, me }: Props) {
  const { ref, w, h } = useBox<HTMLDivElement>()
  const shown = useShown()
  const busy = useBusy()
  const key = voteKey(view.hand, view.runoff)
  const picked = usePick(key)
  const ids = seatOrder(shown.ids, me)
  const { size, spots, rug } = layout(ids.length, w, h)
  const canPick = !busy && view.phase === 'vote' && view.can.vote
  const right = view.guess?.right ?? null
  return (
    <div ref={ref} dir="ltr" className="relative min-h-0 flex-1">
      {w > 0 && (
        <>
          <Rug className="absolute top-1/2 left-1/2 -translate-1/2 drop-shadow-none" style={{ width: rug.w, height: rug.h }} />
          <div data-fx="tray" className="absolute top-1/2 left-1/2 flex -translate-1/2 flex-col items-center" style={{ width: rug.w * 0.62 }}>
            <TeaTray className="live w-full" />
            {shown.category && <CategorySign key={`${String(shown.hand)}:${shown.category}`} category={shown.category} hand={shown.hand} hands={view.hands} />}
          </div>
          {ids.map((id, i) => {
            const p = view.players.find((x) => x.id === id)
            const spot = spots[i]
            if (!p || !spot) return null
            const pickable = canPick && view.can.voteFor.includes(id)
            return (
              <Seat
                key={id}
                id={id}
                name={p.name}
                look={p.look}
                size={id === me ? Math.round(size * 1.08) : size}
                x={spot.x}
                y={spot.y}
                you={id === me}
                mood={moodOf(shown, id, right)}
                connected={p.connected}
                score={shown.scores[id] ?? p.score}
                mark={shown.phase === 'deal' ? (shown.seen[id] ? 'seen' : 'card') : shown.phase === 'vote' && shown.voted[id] ? 'voted' : null}
                pointed={shown.pointed[id] ?? 0}
                role={shown.phase === 'ask' ? (shown.turn?.asker === id ? 'asker' : shown.turn?.target === id ? 'target' : null) : null}
                accused={shown.accused === id}
                outsider={shown.outsider === id}
                picked={picked === id && view.phase === 'vote'}
                onPick={
                  pickable
                    ? () => {
                        haptic('select')
                        pickStore.set(key, id)
                        realtime.act({ type: 'vote', target: id })
                      }
                    : undefined
                }
              />
            )
          })}
        </>
      )}
    </div>
  )
}

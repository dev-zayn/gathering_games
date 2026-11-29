import type { MostLikelyView, RoomView } from '@shared/protocol'
import { GameSheet } from '@/features/door/GameSheet'
import { Standings } from './Standings'

/** Everyone's crowns so far, in a sheet over the round. */
export function BoardSheet({ view, room, onClose }: { view: MostLikelyView; room: RoomView; onClose: () => void }) {
  return (
    <GameSheet title="التيجان" description="منو جمع أكثر تيجان لحد هسه" onClose={onClose}>
      <Standings room={room} crowns={view.crowns} />
    </GameSheet>
  )
}

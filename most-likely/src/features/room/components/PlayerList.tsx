import { Crown } from 'lucide-react'
import type { RoomView } from '@shared/protocol'
import { ContestantTile } from '@/features/most-likely/cards/ContestantTile'
import { cn } from '@/lib/utils'

/**
 * Tonight's contestants: everyone in the room at their podium (the face each
 * keeps all game), «إنت», the host's crown, faded while away.
 */
export function PlayerList({ room }: { room: RoomView }) {
  return (
    <section className="flex flex-col gap-3 rounded-card border-2 border-ink bg-stage-lit/80 p-3">
      <h2 className="flex items-center justify-between px-1 font-display text-24 leading-tight text-chalk">
        المتسابقين
        <span className="rounded-full border-2 border-ink bg-gold px-2.5 pt-0.5 text-17 leading-snug text-ink">{String(room.players.length)}</span>
      </h2>
      <ul className="grid grid-cols-4 gap-x-2 gap-y-3">
        {room.players.map((p, i) => (
          <li key={p.id} aria-label={p.connected ? p.name : `${p.name}، مو متصل`} className={cn('animate-pop', !p.connected && 'opacity-45')}>
            <ContestantTile
              seat={i}
              name={p.id === room.you ? 'إنت' : p.name}
              size="sm"
              tag={
                p.id === room.hostId ? (
                  <span className="grid size-6 place-items-center rounded-full border-2 border-ink bg-gold">
                    <Crown aria-label="صاحب الغرفة" className="size-3.5 text-ink" />
                  </span>
                ) : undefined
              }
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

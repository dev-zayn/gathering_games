import { Crown } from 'lucide-react'
import type { RoomView } from '@shared/protocol'
import { Mugshot } from '@/features/mafia/cards/Mugshot'
import { lookOf } from '@/features/mafia/data/suspect-looks'
import { cn } from '@/lib/utils'

/**
 * Who's in the room, as the photographs pinned on the station's board: each
 * seat's mugshot (the one it keeps all game), «إنت», the host's crown, faded
 * while away.
 */
export function PlayerList({ room }: { room: RoomView }) {
  return (
    <section className="flex flex-col gap-3 rounded-card border-2 border-ink bg-night-lit/80 p-3">
      <h2 className="flex items-center justify-between px-1 font-display text-24 leading-tight text-chalk">
        المشتبه بيهم
        <span className="rounded-full border-2 border-ink bg-lamp px-2.5 pt-0.5 text-17 leading-snug text-ink">{String(room.players.length)}</span>
      </h2>
      <ul className="grid grid-cols-4 gap-2">
        {room.players.map((p, i) => (
          <li key={p.id} aria-label={p.connected ? p.name : `${p.name}، مو متصل`} className={cn('animate-pop', !p.connected && 'opacity-45')}>
            <Mugshot
              look={lookOf(i)}
              name={p.id === room.you ? 'إنت' : p.name}
              tag={
                p.id === room.hostId ? (
                  <span className="grid size-6 place-items-center rounded-full border-2 border-ink bg-lamp">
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

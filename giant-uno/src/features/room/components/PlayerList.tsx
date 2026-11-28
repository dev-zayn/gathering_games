import { Crown } from 'lucide-react'
import type { RoomView } from '@shared/protocol'
import { cn } from '@/lib/utils'

/** Who's in the room, each in a chip with their initial: the host's crown, «إنت», faded while away. */
export function PlayerList({ room }: { room: RoomView }) {
  return (
    <section className="flex flex-col gap-3 rounded-card border-2 border-ink bg-cream p-4 text-ink shadow-hard-lg">
      <h2 className="flex items-center justify-between font-display text-24 leading-tight">
        اللاعبين
        <span className="rounded-full border-2 border-ink bg-gold px-2.5 pt-0.5 text-17 leading-snug">{String(room.players.length)}</span>
      </h2>
      <ul className="flex flex-wrap gap-2">
        {room.players.map((p) => (
          <li
            key={p.id}
            aria-label={p.connected ? undefined : `${p.name}، مو متصل`}
            className={cn(
              'flex min-h-10 max-w-44 animate-pop items-center gap-1.5 rounded-full border-2 border-ink py-1 ps-1 pe-3 font-display text-17 leading-none',
              p.id === room.you ? 'bg-gold' : 'bg-paper',
              !p.connected && 'opacity-50',
            )}
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-cream text-15">{p.name.slice(0, 1)}</span>
            <span className="truncate pt-0.5">{p.id === room.you ? 'إنت' : p.name}</span>
            {p.id === room.hostId && <Crown aria-label="صاحب الغرفة" className="size-4 shrink-0 text-gold-deep" />}
          </li>
        ))}
      </ul>
    </section>
  )
}

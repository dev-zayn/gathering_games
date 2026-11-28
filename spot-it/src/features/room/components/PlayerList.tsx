import { Crown } from 'lucide-react'
import type { RoomView } from '@shared/protocol'
import { Board } from '@/components/souq/Board'
import { cn } from '@/lib/utils'

interface Props {
  room: RoomView
}

/** Who's at the stall: each a tag, the host's with a crown, yours in turmeric, a dropped phone faded. */
export function PlayerList({ room }: Props) {
  return (
    <Board className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between">
        <h2 className="font-sign text-24 leading-none">الربع</h2>
        <span className="font-sign text-17 text-ink-soft">{`${String(room.players.length)} بالسوگ`}</span>
      </div>
      <ul className="flex flex-wrap gap-2">
        {room.players.map((p) => (
          <li
            key={p.id}
            aria-label={p.connected ? undefined : `${p.name}، مو متصل`}
            className={cn(
              'flex min-h-10 max-w-44 animate-pop items-center gap-1.5 rounded-control border-2 border-ink px-3 pt-1 font-sign text-17 leading-none shadow-sticker-sm',
              p.id === room.you ? 'bg-turmeric' : 'bg-cream',
              !p.connected && 'opacity-50',
            )}
          >
            {p.id === room.hostId && <Crown aria-label="صاحب الغرفة" className="size-4 shrink-0 text-brass-deep" />}
            <span className="truncate">{p.id === room.you ? `${p.name} (إنت)` : p.name}</span>
          </li>
        ))}
      </ul>
    </Board>
  )
}

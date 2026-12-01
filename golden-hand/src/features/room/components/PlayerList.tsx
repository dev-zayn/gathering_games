import { Crown, WifiOff } from 'lucide-react'
import { PLAYER_LIMITS } from '@shared/games'
import type { RoomView } from '@shared/protocol'
import { CardBack } from '@/features/golden-hand/art/cards'
import { cn } from '@/lib/utils'

const TILTS = ['-rotate-4', 'rotate-2', 'rotate-6'] as const

/** Everyone at the floor, a card each, and the seats still free. */
export function PlayerList({ room }: { room: RoomView }) {
  // The free seats that finish the row, never a wall of empty ones.
  const free = Math.min(Math.max(0, PLAYER_LIMITS['golden-hand'].max - room.players.length), (3 - (room.players.length % 3)) % 3)
  return (
    <section aria-label="اللاعبون" className="flex flex-col gap-2">
      <h2 className="flex items-baseline justify-between px-1 font-decree text-16 text-ink">
        على الطاولة
        <span className="font-sans text-12 font-normal text-ink-faint">{`${String(room.players.length)} من ${String(PLAYER_LIMITS['golden-hand'].max)}`}</span>
      </h2>
      <ul className="grid grid-cols-3 gap-2">
        {room.players.map((p, i) => (
          <li key={p.id} style={{ animationDelay: `${String(i * 80)}ms` }} className="flex min-h-24 animate-rise-in flex-col items-center justify-center gap-1 rounded-card border border-hairline wood-face p-2 text-center shadow-slab">
            <CardBack className={cn('h-14', TILTS[i % 3])} />
            <p className={cn('flex max-w-full items-center gap-1 text-14 font-semibold', p.connected ? 'text-ink' : 'text-ink-faint')}>
              <span className="truncate">{p.name}</span>
              {p.id === room.hostId && <Crown aria-label="صاحب الغرفة" className="size-3.5 shrink-0 text-gold" />}
              {!p.connected && <WifiOff aria-label="غير متصل" className="size-3.5 shrink-0 text-crimson-lit" />}
            </p>
            {p.id === room.you && <span className="text-11 text-gold-lit">أنت</span>}
          </li>
        ))}
        {Array.from({ length: free }, (_, i) => (
          <li key={`free-${String(i)}`} className="grid min-h-24 place-items-center rounded-card border-2 border-dashed border-hairline-strong text-13 text-ink-faint">
            مقعد شاغر
          </li>
        ))}
      </ul>
    </section>
  )
}

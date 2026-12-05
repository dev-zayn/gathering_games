import { Crown, WifiOff } from 'lucide-react'
import { coloursFor } from '@shared/ludo'
import { PLAYER_LIMITS } from '@shared/games'
import type { RoomView } from '@shared/protocol'
import { Pawn } from '@/features/ludo/art'
import { cn } from '@/lib/utils'

/** Everyone at the table, a card each with the colour they will play, and the seats still free. */
export function PlayerList({ room }: { room: RoomView }) {
  const { max } = PLAYER_LIMITS.ludo
  const free = Math.max(0, max - room.players.length)
  const colours = coloursFor(Math.max(2, Math.min(max, room.players.length)), 0)
  return (
    <section aria-label="اللاعبون" className="flex flex-col gap-2">
      <h2 className="flex items-baseline justify-between px-1 font-decree text-16 text-ink">
        حول الطاولة
        <span className="font-sans text-12 font-normal text-ink-faint">{`${String(room.players.length)} من ${String(max)}`}</span>
      </h2>
      <ul className="grid grid-cols-2 gap-2">
        {room.players.map((p, i) => (
          <li key={p.id} style={{ animationDelay: `${String(i * 80)}ms` }} className="flex min-h-24 animate-rise-in flex-col items-center justify-center gap-1 rounded-card border border-hairline wood-face p-2 text-center shadow-slab">
            <Pawn colour={colours[i] ?? 0} className={cn('h-9 w-auto', i >= max && 'opacity-40')} />
            <p className={cn('flex max-w-full items-center gap-1 text-14 font-semibold', p.connected ? 'text-ink' : 'text-ink-faint')}>
              <span className="truncate">{p.name}</span>
              {p.id === room.hostId && <Crown aria-label="صاحب الغرفة" className="size-3.5 shrink-0 text-gold" />}
              {!p.connected && <WifiOff aria-label="غير متصل" className="size-3.5 shrink-0 text-crimson-lit" />}
            </p>
            {p.id === room.you && <span className="text-11 text-gold-lit">أنت</span>}
          </li>
        ))}
        {Array.from({ length: free }, (_, i) => (
          <li key={`free-${String(i)}`} className="grid min-h-24 place-items-center rounded-card border-2 border-dashed border-hairline-strong px-2 text-center text-13 text-ink-faint">
            مقعد فارغ
          </li>
        ))}
      </ul>
    </section>
  )
}

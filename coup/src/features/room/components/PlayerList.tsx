import { Crown, WifiOff } from 'lucide-react'
import { PLAYER_LIMITS } from '@shared/games'
import type { RoomView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { CardBack } from '@/features/coup/components/CardBack'

interface Props {
  room: RoomView
}

/** Who has come to court: each player with their two cards waiting face down, and the seats still free. */
export function PlayerList({ room }: Props) {
  const free = Math.max(0, PLAYER_LIMITS.coup.max - room.players.length)
  return (
    <section aria-label="اللاعبين" className="flex flex-col gap-2">
      <h2 className="flex items-baseline justify-between px-1 font-decree text-16 font-bold text-ink">
        اللاعبين
        <span className="font-sans text-12 font-normal text-ink-faint">{`${String(room.players.length)} من ${String(PLAYER_LIMITS.coup.max)}`}</span>
      </h2>
      <ul className="grid grid-cols-3 gap-2">
        {room.players.map((p, i) => (
          <li
            key={p.id}
            style={{ animationDelay: `${String(i * 60)}ms` }}
            className="flex min-h-24 animate-rise-in flex-col items-center justify-center gap-1.5 rounded-card border border-hairline bg-velvet p-2 text-center shadow-slab"
          >
            <span aria-hidden className="flex -space-x-3">
              <CardBack size="sm" className="-rotate-6" />
              <CardBack size="sm" className="rotate-6" />
            </span>
            <p className={cn('flex max-w-full items-center gap-1 text-13 font-semibold', p.connected ? 'text-ink' : 'text-ink-faint')}>
              <span className="truncate">{p.name}</span>
              {p.id === room.hostId && <Crown aria-label="صاحب الغرفة" className="size-3.5 shrink-0 text-gold" />}
              {!p.connected && <WifiOff aria-label="مو متصل" className="size-3 shrink-0 text-crimson-lit" />}
            </p>
            {p.id === room.you && <span className="text-11 text-gold-lit">إنت</span>}
          </li>
        ))}
        {Array.from({ length: free }, (_, i) => (
          <li key={`free-${String(i)}`} className="grid min-h-24 place-items-center rounded-card border border-dashed border-hairline-strong text-12 text-ink-faint">
            مقعد فاضي
          </li>
        ))}
      </ul>
    </section>
  )
}

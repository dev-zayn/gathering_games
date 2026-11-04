import { Crown, WifiOff } from 'lucide-react'
import { PLAYER_LIMITS } from '@shared/games'
import type { RoomView } from '@shared/protocol'
import { TOKEN_IDS } from '@shared/data/tokens'
import { TokenArt } from '@/features/monopoly/art/tokens'
import { cn } from '@/lib/utils'

interface Props {
  room: RoomView
}

/** Who has come to the table, each with a token standing ready, and the seats still free. */
export function PlayerList({ room }: Props) {
  const free = Math.max(0, PLAYER_LIMITS.monopoly.max - room.players.length)
  return (
    <section aria-label="اللاعبين" className="flex flex-col gap-2">
      <h2 className="flex items-baseline justify-between px-1 font-decree text-16 text-ink">
        اللاعبين
        <span className="font-sans text-12 font-normal text-ink-faint">{`${String(room.players.length)} من ${String(PLAYER_LIMITS.monopoly.max)}`}</span>
      </h2>
      <ul className="grid grid-cols-4 gap-2">
        {room.players.map((p, i) => (
          <li
            key={p.id}
            style={{ animationDelay: `${String(i * 60)}ms` }}
            className="flex min-h-24 animate-rise-in flex-col items-center justify-center gap-1 rounded-card border border-hairline bg-velvet p-1.5 text-center shadow-slab"
          >
            <TokenArt id={TOKEN_IDS[i % TOKEN_IDS.length] ?? 'tuktuk'} className="size-11" />
            <p className={cn('flex max-w-full items-center gap-1 text-12 font-semibold', p.connected ? 'text-ink' : 'text-ink-faint')}>
              <span className="truncate">{p.name}</span>
              {p.id === room.hostId && <Crown aria-label="صاحب الغرفة" className="size-3 shrink-0 text-gold" />}
              {!p.connected && <WifiOff aria-label="مو متصل" className="size-3 shrink-0 text-crimson-lit" />}
            </p>
            {p.id === room.you && <span className="text-10 text-gold-lit">إنت</span>}
          </li>
        ))}
        {Array.from({ length: free }, (_, i) => (
          <li key={`free-${String(i)}`} className="grid min-h-24 place-items-center rounded-card border border-dashed border-hairline-strong text-11 text-ink-faint">
            فاضي
          </li>
        ))}
      </ul>
    </section>
  )
}

import { Crown, WifiOff } from 'lucide-react'
import { PLAYER_LIMITS } from '@shared/games'
import type { RoomView } from '@shared/protocol'
import { Face } from '@/features/salfa/art/faces/Face'
import { cn } from '@/lib/utils'

interface Props {
  room: RoomView
}

/** Who has come to the گعدة, each a face on a cushion (the faces the deal will keep), and the seats still free. */
export function PlayerList({ room }: Props) {
  const { min, max } = PLAYER_LIMITS.salfa
  const free = Math.max(0, Math.max(min, Math.min(max, room.players.length + 1)) - room.players.length)
  return (
    <section aria-label="اللاعبين" className="flex flex-col gap-2">
      <h2 className="flex items-baseline justify-between px-1 font-display text-17 text-ink">
        الگعدة
        <span className="font-sans text-12 text-ink-faint">{`${String(room.players.length)} من ${String(max)}`}</span>
      </h2>
      <ul className="grid grid-cols-4 gap-2">
        {room.players.map((p, i) => (
          <li
            key={p.id}
            style={{ animationDelay: `${String(i * 60)}ms` }}
            className="flex min-h-24 animate-rise-in flex-col items-center justify-center gap-1 rounded-card border-[2.5px] border-ink bg-paper p-1.5 text-center shadow-sticker-sm"
          >
            <span className={cn('size-12 overflow-hidden rounded-full border-2 border-ink bg-paper-deep', !p.connected && 'opacity-50 grayscale')}>
              <Face look={i} mood={p.connected ? 'happy' : 'sad'} className="size-full" />
            </span>
            <p className={cn('flex max-w-full items-center gap-1 text-12 font-bold', p.connected ? 'text-ink' : 'text-ink-faint')}>
              <span className="truncate">{p.name}</span>
              {p.id === room.hostId && <Crown aria-label="صاحب الغرفة" className="size-3 shrink-0 text-saffron-deep" />}
              {!p.connected && <WifiOff aria-label="مو متصل" className="size-3 shrink-0 text-pome" />}
            </p>
            {p.id === room.you && <span className="text-10 font-bold text-indigo">إنت</span>}
          </li>
        ))}
        {Array.from({ length: free }, (_, i) => (
          <li key={`free-${String(i)}`} className="grid min-h-24 place-items-center rounded-card border-[2.5px] border-dashed border-ink/30 text-11 text-ink-faint">
            دوشك فاضي
          </li>
        ))}
      </ul>
    </section>
  )
}

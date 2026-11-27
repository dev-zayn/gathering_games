import { DoorOpen } from 'lucide-react'
import type { RoomView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { Crown } from '@/features/salfa/art'
import type { Result } from '@/lib/gathering/bridge'
import { realtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'

interface Props {
  room: RoomView | null
  results: Result[] | null
}

/** The round is over: the players as گعدة ranked them, and the way back to the room. */
export function RoundOver({ room, results }: Props) {
  const nameOf = (id: string) => room?.players.find((p) => p.id === id)?.name ?? '؟'
  const rows = [...(results ?? [])].sort((a, b) => (a.rank ?? 0) - (b.rank ?? 0))
  const top = rows[0]
  const won = top?.player === room?.you && (top?.rank ?? 0) < (rows[1]?.rank ?? Infinity)
  return (
    <div className="flex flex-1 flex-col gap-4">
      <header className="flex flex-col items-center gap-2 pt-8 text-center">
        <Crown className="w-20 animate-crown" />
        <p className="animate-celebrate font-display text-40 leading-tight text-carpet">{won ? 'إنت فاهم السوالف!' : 'خلصت الگعدة'}</p>
      </header>
      {rows.length > 0 && (
        <ol className="flex flex-col rounded-card border-[2.5px] border-ink bg-paper px-4 py-1 shadow-sticker">
          {rows.map((r, i) => (
            <li key={r.player} className="flex min-h-13 items-center gap-3 border-b-2 border-ink/10 last:border-b-0">
              <span className={cn('w-6 text-center font-display text-20 tabular-nums', i === 0 ? 'text-saffron-deep' : 'text-ink-faint')}>{r.rank ?? i + 1}</span>
              <span className={cn('flex-1 truncate text-15 font-bold', r.player === room?.you ? 'text-indigo' : 'text-ink')}>{nameOf(r.player)}</span>
              <span className="font-display text-18 text-ink">{r.score}</span>
            </li>
          ))}
        </ol>
      )}
      <Button size="lg" className="mt-auto" onClick={() => { realtime.close() }}>
        <DoorOpen />
        رجوع للغرفة
      </Button>
    </div>
  )
}

import { DoorOpen } from 'lucide-react'
import type { RoomView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { CrownMark, Skyline } from '@/features/monopoly/art/props'
import type { Result } from '@/lib/gathering/bridge'
import { realtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'

interface Props {
  room: RoomView | null
  results: Result[] | null
}

/** The round is over: the landlords as گعدة ranked them, and the way back to the room. */
export function RoundOver({ room, results }: Props) {
  const nameOf = (id: string) => room?.players.find((p) => p.id === id)?.name ?? '؟'
  const rows = [...(results ?? [])].sort((a, b) => (a.rank ?? 0) - (b.rank ?? 0))
  const top = rows[0]
  const won = top?.player === room?.you && (top?.rank ?? 0) < (rows[1]?.rank ?? Infinity)
  return (
    <div className="flex flex-1 flex-col gap-4">
      <header className="flex flex-col items-center gap-2 pt-8 text-center">
        <CrownMark className="size-20 animate-crown" />
        <p className="animate-celebrate font-decree text-40 leading-tight text-gold-lit">{won ? 'إنت أكبر ملّاك!' : 'خلصت اللعبة'}</p>
      </header>
      {rows.length > 0 && (
        <ol className="flex flex-col rounded-card border border-hairline bg-velvet px-4 py-1 shadow-slab">
          {rows.map((r, i) => (
            <li key={r.player} className="flex min-h-14 items-center gap-3 border-b border-hairline last:border-b-0">
              <span className={cn('w-6 text-center font-decree text-18 tabular-nums', i === 0 ? 'text-gold-lit' : 'text-ink-faint')}>{r.rank ?? i + 1}</span>
              <span className={cn('flex-1 truncate text-15 font-semibold', r.player === room?.you ? 'text-gold-lit' : 'text-ink')}>{nameOf(r.player)}</span>
              {i === 0 && <CrownMark className="size-7" />}
            </li>
          ))}
        </ol>
      )}
      <Skyline className="mt-auto w-full opacity-70" />
      <Button size="lg" onClick={() => { realtime.close() }}>
        <DoorOpen />
        رجوع للغرفة
      </Button>
    </div>
  )
}

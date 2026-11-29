import type { RoomView, Tally } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { Portrait } from '../cards/Portrait'
import { seatByName } from '../lib/seats'

interface Props {
  room: RoomView
  counts: readonly Tally[]
  crowned: readonly string[]
}

/** How the room voted: each name pointed at, their portrait, a bar as long as their votes, the crowned in gold. */
export function VoteBars({ room, counts, crowned }: Props) {
  const top = Math.max(1, ...counts.map((c) => c.votes))
  return (
    <ul aria-label="الأصوات" className="flex flex-col gap-1.5 rounded-card border-2 border-ink bg-cream p-2.5 text-ink shadow-card">
      {counts.map((c, i) => {
        const won = crowned.includes(c.name)
        return (
          <li key={c.name} className="flex items-center gap-2">
            <Portrait seat={seatByName(room, c.name)} className="size-8 shrink-0" />
            <span className="w-20 truncate font-display text-15 leading-snug">{c.name}</span>
            <span className="relative h-5 flex-1 overflow-hidden rounded-full bg-cream-deep">
              <span
                // Grows from the name's side: the start, the right in the Arabic page.
                className={cn('absolute inset-y-0 start-0 origin-right animate-grow rounded-full border-2 border-ink', won ? 'bg-gold' : 'bg-light-sky')}
                style={{ width: `${String((c.votes / top) * 100)}%`, animationDelay: `${String(200 + i * 120)}ms` }}
              />
            </span>
            <span className="w-6 text-center font-display text-17 leading-none">{String(c.votes)}</span>
          </li>
        )
      })}
    </ul>
  )
}

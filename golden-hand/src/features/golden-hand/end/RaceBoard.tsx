import { WifiOff } from 'lucide-react'
import type { Racer } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { num } from '../lib/format'
import { standing } from '../lib/standing'

/** The race, furthest first: rank, name, where each stands and the points gathered. */
export function RaceBoard({ racers, you }: { racers: readonly Racer[]; you: string | null }) {
  return (
    <ol className="flex flex-col gap-1.5">
      {racers.map((r) => (
        <li
          key={r.id}
          className={cn(
            'flex items-center gap-2 rounded-card border px-2 py-1.5',
            r.id === you ? 'border-gold bg-gold-soft/60' : 'border-hairline bg-lapis-deep/50',
          )}
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-gold-deep gold-face font-num text-15 font-bold text-gold-ink">{r.rank}</span>
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-1 truncate text-14 font-semibold text-ink">
              {r.name}
              {!r.connected && <WifiOff aria-label="غير متصل" className="size-3.5 text-crimson-lit" />}
            </span>
            <span className={cn('block truncate text-11', r.stage === 'lost' ? 'text-crimson-lit' : 'text-ink-soft')}>{standing(r)}</span>
          </span>
          <span className="font-num text-15 font-bold text-gold-lit">{num(r.points)}</span>
        </li>
      ))}
    </ol>
  )
}

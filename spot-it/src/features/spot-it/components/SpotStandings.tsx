import { Crown } from 'lucide-react'
import type { SpotView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { COUNT_WORDS } from '../data/modes'

/** Who leads, best first, as a row of chips (so a round never scrolls): the most cards, or the fewest where the fewest win. */
export function SpotStandings({ view }: { view: SpotView }) {
  return (
    <section aria-label="الحساب" className="flex flex-col gap-2">
      <p className="text-center text-12 text-ink-faint">{`${COUNT_WORDS[view.mode]}${view.lowWins ? ' · الأقل يفوز' : ''}`}</p>
      <ol className="flex flex-wrap justify-center gap-2">
        {view.standings.map((row, i) => (
          <li
            key={`${String(i)}-${row.name}`}
            className={cn(
              'flex min-h-9 max-w-40 items-center gap-1.5 rounded-control border-2 bg-screen px-2.5 font-display text-14 leading-none font-bold shadow-pixel',
              row.you ? 'border-neon text-neon' : 'border-hairline text-ink',
            )}
          >
            {i === 0 ? (
              <Crown aria-label="الأول" className="size-4 shrink-0 text-coin" />
            ) : (
              <span dir="ltr" className="font-pixel text-9 text-ink-faint">
                {String(i + 1)}
              </span>
            )}
            <span className="truncate">{row.you ? 'إنت' : row.name}</span>
            <span dir="ltr" className="shrink-0 font-pixel text-9 text-coin">
              {String(row.count)}
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}

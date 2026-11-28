import { PixelTag } from '@/components/game/PixelTag'
import { cn } from '@/lib/utils'
import { seconds } from '../lib/format'
import type { BoardRow } from '../lib/sprint-board'

/** The platform's board for ضد الساعة: the player and their friends, the fastest first. */
export function FriendsBoard({ rows }: { rows: readonly BoardRow[] }) {
  return (
    <section
      aria-labelledby="sprint-friends"
      className="flex animate-rise-in flex-col gap-2 rounded-card border-2 border-hairline bg-card p-3 shadow-pixel"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 id="sprint-friends" className="font-display text-15 font-bold">
          ويا ربعك
        </h2>
        <PixelTag className="text-coin">FRIENDS</PixelTag>
      </div>
      <ol className="flex flex-col">
        {rows.map((row) => (
          <li key={row.id} className="flex min-h-9 items-center gap-3 border-b border-divider last:border-b-0">
            <PixelTag className={cn('w-6', row.rank === 1 ? 'text-coin' : 'text-ink-faint')}>{String(row.rank)}</PixelTag>
            <span className="flex min-w-0 flex-1 items-center gap-2">
              <span className={cn('truncate font-display text-14 font-bold', row.you && 'text-neon')}>{row.name}</span>
              {row.you && <span className="shrink-0 rounded-control bg-neon-soft px-1.5 text-12 font-bold text-neon">أنت</span>}
            </span>
            <PixelTag className="text-ink">{seconds(row.best)}</PixelTag>
          </li>
        ))}
      </ol>
    </section>
  )
}

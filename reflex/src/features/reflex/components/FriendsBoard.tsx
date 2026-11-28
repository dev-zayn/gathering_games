import { PixelTag } from '@/components/game/PixelTag'
import type { FriendRow } from '@/lib/scores'
import { cn } from '@/lib/utils'

/** گعدة's board for the run: the player among their friends, each one's best average. */
export function FriendsBoard({ rows }: { rows: FriendRow[] }) {
  return (
    <section className="flex animate-rise-in flex-col gap-2 rounded-card border-2 border-hairline bg-card p-3 shadow-pixel">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-15 font-bold">ترتيبك بين ربعك</h2>
        <PixelTag className="text-coin">FRIENDS</PixelTag>
      </div>
      <ol className="flex flex-col">
        {rows.map((row) => (
          <li key={row.id} className="flex min-h-9 items-center gap-3 border-b border-divider last:border-b-0">
            <PixelTag className={cn('w-6', row.rank === 1 ? 'text-coin' : 'text-ink-faint')}>{String(row.rank)}</PixelTag>
            <span className={cn('flex min-w-0 flex-1 items-center gap-1.5 font-display text-14 font-bold', row.you && 'text-neon')}>
              <span className="truncate">{row.nickname}</span>
              {row.you && <span className="shrink-0 rounded-control bg-neon-soft px-1.5 text-11 font-bold text-neon">أنت</span>}
            </span>
            <PixelTag className={row.you ? 'text-neon' : 'text-ink'}>{`${String(row.best)}ms`}</PixelTag>
          </li>
        ))}
      </ol>
    </section>
  )
}

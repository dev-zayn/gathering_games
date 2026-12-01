import { Crown } from 'lucide-react'
import type { BoardEntry } from '@/lib/gathering/bridge'
import { cn } from '@/lib/utils'
import { reachWords } from '../lib/reach'

const SHOWN = 5

/** The friends' board of runs alone: how far each got, ranked, this player's row lit (and kept, if it ranks lower). */
export function FriendsBoard({ rows }: { rows: BoardEntry[] }) {
  const top = rows.slice(0, SHOWN)
  const mine = rows.find((r) => r.you)
  const shown = mine && !top.includes(mine) ? [...top, mine] : top
  const alone = rows.every((r) => r.you)
  return (
    <section aria-label="أصدقاؤك" className="flex flex-col gap-1 rounded-card border border-hairline wood-face px-3 py-2 shadow-slab">
      <h3 className="font-decree text-16 text-gold-lit">أصدقاؤك: أبعد وصول</h3>
      {alone ? (
        <p className="text-13 text-ink-soft">لم يلعب أحد من أصدقائك سهرة وحده بعد.</p>
      ) : (
        <ol className="flex flex-col">
          {shown.map((r) => (
            <li key={r.id} className={cn('flex min-h-8 items-center gap-2 border-b border-hairline last:border-b-0', r.you ? 'font-bold text-gold-lit' : 'text-ink')}>
              <span className="w-6 text-center font-num text-14 font-bold">{r.rank === 1 ? <Crown aria-label="الأول" className="mx-auto size-4 text-gold" /> : String(r.rank)}</span>
              <span className="min-w-0 flex-1 truncate text-14">{r.you ? 'أنت' : r.nickname}</span>
              <span className="text-13 text-ink-soft">{reachWords(r.best)}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

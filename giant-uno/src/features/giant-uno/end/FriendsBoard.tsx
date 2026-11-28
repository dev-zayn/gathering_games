import { Crown } from 'lucide-react'
import type { BoardEntry } from '@/lib/gathering/bridge'
import { cn } from '@/lib/utils'

const SHOWN = 5

/** The friends' board against the computer: the best hands, ranked, the player's row lit (and kept, if it ranks lower). */
export function FriendsBoard({ rows }: { rows: BoardEntry[] }) {
  const top = rows.slice(0, SHOWN)
  const mine = rows.find((r) => r.you)
  const shown = mine && !top.includes(mine) ? [...top, mine] : top
  const alone = rows.every((r) => r.you)
  return (
    <div className="flex flex-col gap-1 border-t-2 border-ink/15 pt-3">
      <h3 className="font-display text-20 leading-tight">ويّا ربعك</h3>
      {alone ? (
        <p className="text-13 text-ink-soft">بعد ماكو أحد من ربعك لعبها ضد الكمبيوتر.</p>
      ) : (
        <ol className="flex flex-col">
          {shown.map((r) => (
            <li key={r.id} className={cn('flex min-h-10 items-center gap-3 border-b border-ink/10 last:border-b-0', r.you && 'font-semibold')}>
              <span className="w-6 text-center font-display text-17">{r.rank === 1 ? <Crown aria-label="الأول" className="mx-auto size-4 text-gold-deep" /> : String(r.rank)}</span>
              <span className="min-w-0 flex-1 truncate font-display text-17 leading-snug">{r.you ? 'إنت' : r.nickname}</span>
              <span className="font-display text-17">{String(r.best)}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

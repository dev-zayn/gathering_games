import type { BoardEntry } from '@/lib/gathering/bridge'
import { PixelTag } from '@/components/game/PixelTag'
import { cn } from '@/lib/utils'

const SHOWN = 5

/** The friends' board against the computer: the best hands, ranked, the player's row lit (and kept, if it ranks lower). */
export function FriendsBoard({ rows }: { rows: BoardEntry[] }) {
  const top = rows.slice(0, SHOWN)
  const mine = rows.find((r) => r.you)
  const shown = mine && !top.includes(mine) ? [...top, mine] : top
  const alone = rows.every((r) => r.you)
  return (
    <div className="flex flex-col gap-1.5 border-t border-divider pt-3">
      <h3 className="font-display text-14 font-bold text-ink">ويا ربعك</h3>
      {alone ? (
        <p className="text-13 text-ink-faint">بعد ماكو أحد من ربعك لعبها ضد الكمبيوتر.</p>
      ) : (
        <ol className="flex flex-col">
          {shown.map((r) => (
            <li key={r.id} className="flex min-h-10 items-center gap-3 border-b border-divider last:border-b-0">
              <PixelTag className={cn('w-8', r.rank === 1 ? 'text-coin' : 'text-ink-faint')}>{`#${String(r.rank)}`}</PixelTag>
              <span className={cn('min-w-0 flex-1 truncate font-display text-14 font-semibold', r.you && 'text-neon')}>{r.nickname}</span>
              {r.you && <span className="rounded-control bg-neon-soft px-1.5 py-0.5 font-display text-11 font-bold text-neon">إنت</span>}
              <PixelTag className="text-ink">{String(r.best)}</PixelTag>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

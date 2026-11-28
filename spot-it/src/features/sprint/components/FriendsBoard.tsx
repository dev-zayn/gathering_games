import { Crown } from 'lucide-react'
import { Board } from '@/components/souq/Board'
import { cn } from '@/lib/utils'
import { seconds } from '../lib/format'
import type { BoardRow } from '../lib/sprint-board'

/** The platform's board for ضد الساعة: the player and their friends, the fastest first. */
export function FriendsBoard({ rows }: { rows: readonly BoardRow[] }) {
  return (
    <Board aria-labelledby="sprint-friends" className="flex animate-rise-in flex-col gap-2 p-3">
      <h2 id="sprint-friends" className="font-sign text-24 leading-none">
        ويّا ربعك
      </h2>
      <ol className="flex flex-col">
        {rows.map((row) => (
          <li
            key={row.id}
            className={cn('flex min-h-11 items-center gap-3 rounded-control px-2 font-sign text-20', row.you && 'bg-turmeric-soft')}
          >
            <span dir="ltr" className={cn('w-6 text-center', row.rank === 1 ? 'text-brass-deep' : 'text-ink-faint')}>
              {row.rank === 1 ? <Crown aria-label="الأول" className="mx-auto size-5" /> : String(row.rank)}
            </span>
            <span className="min-w-0 flex-1 truncate">{row.you ? `${row.name} (إنت)` : row.name}</span>
            <span dir="ltr" className="text-sumac">
              {seconds(row.best)}
            </span>
          </li>
        ))}
      </ol>
    </Board>
  )
}

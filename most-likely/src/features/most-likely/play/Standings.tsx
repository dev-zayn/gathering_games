import type { RoomView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { Portrait } from '../cards/Portrait'
import { myName, seatByName } from '../lib/seats'

interface Props {
  room: RoomView
  crowns: readonly { name: string; score: number }[]
}

/** Everyone's crowns so far, the most first, this phone's row in gold: the board's sheet and the end. */
export function Standings({ room, crowns }: Props) {
  const me = myName(room)
  // Equal counts share a place: 1, 1, 3.
  const rankOf = (score: number) => 1 + crowns.filter((c) => c.score > score).length
  return (
    <ol className="flex flex-col rounded-card border-2 border-ink bg-cream px-3 py-1 text-ink shadow-card">
      {crowns.map((c) => {
        const rank = rankOf(c.score)
        return (
          <li key={c.name} className={cn('flex min-h-11 items-center gap-2.5 border-b-2 border-divider last:border-b-0', c.name === me && 'font-semibold')}>
            <span className="w-6 text-center font-display text-17">{String(rank)}</span>
            <Portrait seat={seatByName(room, c.name)} crowned={rank === 1 && c.score > 0 ? 'worn' : false} className="size-8 shrink-0" />
            <span className={cn('flex-1 truncate font-display text-17 leading-snug', c.name === me && 'rounded-full bg-gold-soft px-2')}>{c.name === me ? `${c.name} (إنت)` : c.name}</span>
            <span className="font-display text-17">{`${String(c.score)} 👑`}</span>
          </li>
        )
      })}
    </ol>
  )
}

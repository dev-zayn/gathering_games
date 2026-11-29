import type { RoomView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { Portrait } from '../cards/Portrait'
import { myName, seatByName } from '../lib/seats'

interface Props {
  room: RoomView
  /** Everyone below the podium's steps, the most first. */
  rest: readonly { name: string; score: number }[]
}

/** Everyone not on the podium, two across: their face, name and crowns, this phone's in gold. */
export function RestChips({ room, rest }: Props) {
  const me = myName(room)
  if (rest.length === 0) return null
  return (
    <ul className="grid grid-cols-2 gap-1.5">
      {rest.map((c, i) => (
        <li
          key={c.name}
          className={cn('flex animate-pop items-center gap-1.5 rounded-full border-2 border-ink py-0.5 ps-0.5 pe-2.5 text-ink', c.name === me ? 'bg-gold' : 'bg-cream')}
          style={{ animationDelay: `${String(1100 + i * 50)}ms` }}
        >
          <Portrait seat={seatByName(room, c.name)} className="size-7 shrink-0" />
          <span className="min-w-0 flex-1 truncate font-display text-15 leading-snug">{c.name}</span>
          <span className="font-display text-15">{`${String(c.score)} 👑`}</span>
        </li>
      ))}
    </ul>
  )
}

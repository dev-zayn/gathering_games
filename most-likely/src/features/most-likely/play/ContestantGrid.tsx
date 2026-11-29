import { m } from 'framer-motion'
import type { Named, RoomView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { ContestantTile } from '../cards/ContestantTile'
import { seatById } from '../lib/seats'

interface Props {
  room: RoomView
  candidates: readonly Named[]
  chosen: string | null
  onChoose: (id: string) => void
}

/** Columns for so many contestants: big while few, five across for a full table, so a small phone never scrolls. */
const cols = (n: number) => (n <= 4 ? 'grid-cols-2 px-8' : n <= 9 ? 'grid-cols-3 px-2' : n <= 12 ? 'grid-cols-4' : 'grid-cols-5 gap-x-1.5')

/** Everyone you may vote for at their podiums: a tap picks one, who steps up into the light while the rest dim. */
export function ContestantGrid({ room, candidates, chosen, onChoose }: Props) {
  return (
    <ul className={cn('grid gap-x-2.5 gap-y-3', cols(candidates.length))}>
      {candidates.map((c, i) => {
        const on = chosen === c.id
        return (
          <li key={c.id} className="animate-pop" style={{ animationDelay: `${String(i * 40)}ms` }}>
            <m.button
              type="button"
              aria-pressed={on}
              aria-label={c.name}
              onClick={() => {
                onChoose(c.id)
              }}
              animate={{ scale: on ? 1.08 : 1, y: on ? -6 : 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              className={cn('block w-full rounded-card outline-none transition-opacity focus-visible:ring-3 focus-visible:ring-gold', chosen !== null && !on && 'opacity-50')}
            >
              <ContestantTile seat={seatById(room, c.id)} name={c.name} crowned={on ? 'new' : false} size={candidates.length > 12 ? 'sm' : 'md'} />
            </m.button>
          </li>
        )
      })}
    </ul>
  )
}

import { m } from 'framer-motion'
import type { Named, RoomView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { Mugshot } from '../../cards/Mugshot'
import { lookById } from '../../lib/seats'

interface Props {
  room: RoomView
  targets: readonly Named[]
  chosen: string | null
  onChoose: (id: string) => void
}

/** Columns for so many photographs: big while few, five across for a full table, so even a small phone never scrolls. */
const cols = (n: number) => (n <= 4 ? 'grid-cols-2 px-6' : n <= 9 ? 'grid-cols-3' : n <= 12 ? 'grid-cols-4' : 'grid-cols-5 gap-2')

/**
 * Whom you may pick, as their photographs on the board. The same for every
 * role, so a glance across the table gives nothing away; the one chosen lifts
 * under the lamp and the others dim.
 */
export function SuspectGrid({ room, targets, chosen, onChoose }: Props) {
  return (
    <ul className={cn('grid gap-2.5', cols(targets.length))}>
      {targets.map((t, i) => {
        const on = chosen === t.id
        return (
          <li key={t.id} className="animate-pop" style={{ animationDelay: `${String(i * 40)}ms` }}>
            <m.button
              type="button"
              aria-pressed={on}
              aria-label={t.name}
              onClick={() => {
                onChoose(t.id)
              }}
              animate={{ scale: on ? 1.06 : 1, y: on ? -4 : 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className={cn(
                'block w-full rounded-paper outline-none transition-opacity focus-visible:ring-3 focus-visible:ring-lamp',
                on ? 'ring-4 ring-lamp' : chosen !== null && 'opacity-55',
              )}
            >
              <Mugshot look={lookById(room, t.id)} name={t.name} size={targets.length > 12 ? 'sm' : 'md'} />
            </m.button>
          </li>
        )
      })}
    </ul>
  )
}

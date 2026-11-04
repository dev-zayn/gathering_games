import type { CoupView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { SeatTile } from './SeatTile'

interface Props {
  view: CoupView
  me: string
}

/** The others round the table, in turn order from this phone's seat: the next to move first. */
export function SeatGrid({ view, me }: Props) {
  const at = Math.max(0, view.seats.findIndex((s) => s.id === me))
  const others = [...view.seats.slice(at + 1), ...view.seats.slice(0, at)].filter((s) => s.id !== me)
  return (
    <section aria-label="اللاعبين" className={cn('grid gap-2', others.length === 1 ? 'grid-cols-1' : others.length <= 4 ? 'grid-cols-2' : 'grid-cols-3')}>
      {others.map((seat, i) => (
        <div key={seat.id} className="animate-rise-in" style={{ animationDelay: `${String(i * 60)}ms` }}>
          <SeatTile seat={seat} view={view} />
        </div>
      ))}
    </section>
  )
}

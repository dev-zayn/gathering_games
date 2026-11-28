import type { UnoSeat, UnoView } from '@shared/protocol'
import { SeatPod } from './SeatPod'

interface Props {
  view: UnoView
  secs: number
  onCatch: (who: string) => void
}

/** Everyone else round the top of the table, in seat order from you. */
export function SeatRow({ view, secs, onCatch }: Props) {
  const at = Math.max(0, view.seats.findIndex((s) => s.you))
  const n = view.seats.length
  // Seat order from you, steady: a reverse turns the ring round the pile, not the seats.
  const others = Array.from({ length: n - 1 }, (_, i) => view.seats[(at + i + 1) % n]).filter((s): s is UnoSeat => s !== undefined && !s.you)
  const totals = view.options.target > 0
  return (
    <ul aria-label="اللاعبين" className="flex flex-wrap items-start justify-center gap-x-2 gap-y-3 pt-6 short:gap-y-2 short:pt-4">
      {others.map((seat) => (
        <SeatPod
          key={seat.id}
          seat={seat}
          moving={seat.id === view.turn}
          secs={secs}
          total={totals ? seat.total : null}
          canCatch={seat.exposed && view.dealt}
          onCatch={() => {
            onCatch(seat.id)
          }}
        />
      ))}
    </ul>
  )
}

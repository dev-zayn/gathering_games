import { useStopwatch } from '../hooks/use-stopwatch'
import { seconds } from '../lib/format'

interface Props {
  go: number
  doneAt: number | null
}

/** The run's clock in seconds and tenths, ticking on its own so the trays don't redraw with it. */
export function SprintClock({ go, doneAt }: Props) {
  const ms = useStopwatch(go, doneAt)
  return (
    <span dir="ltr" role="timer" className="min-w-12 text-center tabular-nums">
      {seconds(ms)}
    </span>
  )
}

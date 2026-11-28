import { useEffect, useState } from 'react'
import { elapsedOf } from '@engine/games/spot-it/sprint'

/** Fine enough for tenths of a second. */
const TICK_MS = 50

/** A run's clock in ms: 0 until `go`, ticking until `doneAt`, then still at the run's time. */
export function useStopwatch(go: number, doneAt: number | null): number {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (doneAt !== null) return
    const timer = window.setInterval(() => {
      setNow(Date.now())
    }, TICK_MS)
    return () => {
      window.clearInterval(timer)
    }
  }, [go, doneAt])

  return elapsedOf({ go, doneAt }, now)
}

import { useEffect } from 'react'
import { busyStore } from '../fx/busy-store'
import { stage } from '../stage/controls'

/** A deed's paper open: the camera goes to its space and back to the table after, unless the theatre has the camera. */
export function useDeedCamera(tile: number | null) {
  useEffect(() => {
    if (tile === null || busyStore.get()) return
    void stage.focus(tile)
    stage.pulse(tile)
    return () => {
      if (!busyStore.get()) void stage.overview()
    }
  }, [tile])
}

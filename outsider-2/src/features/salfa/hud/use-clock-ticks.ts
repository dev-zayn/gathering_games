import { useEffect, useRef } from 'react'
import type { SalfaView } from '@shared/protocol'
import { haptic } from '@/lib/miniapp'
import { tick } from '@/lib/sound'
import { useBusy } from '../fx/busy-store'

/** The last five seconds of a wait this phone owes something to tick, once a second. */
export function useClockTicks(view: SalfaView | null, now: number): void {
  const busy = useBusy()
  const last = useRef(0)
  const c = view?.can
  const owes = !!c && (c.see || c.question || c.answer || c.asked || (c.vote && !view.players.find((p) => p.you)?.voted) || c.guess)
  const left = view && view.until > 0 ? Math.ceil((view.until - now) / 1000) : 0
  useEffect(() => {
    if (busy || !owes || left < 1 || left > 5 || left === last.current) return
    last.current = left
    tick()
    if (left <= 3) haptic('short')
  }, [busy, owes, left])
}

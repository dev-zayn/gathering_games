import { useEffect } from 'react'
import { BellRing } from 'lucide-react'
import { realtime, useRealtime } from '@/lib/realtime/connection'

/**
 * «دورك!» dropping over the top of the screen when a turn notification lands on
 * your player channel (every living phone gets one each night, so it gives
 * nothing away). A tap, 2 s or the move made clears it; the buzz and chime
 * already fired in `alertTurn`.
 */
export function TurnAlert() {
  const { turn } = useRealtime()
  useEffect(() => {
    if (!turn) return
    const t = window.setTimeout(() => {
      realtime.dismissTurn()
    }, 2000)
    return () => {
      window.clearTimeout(t)
    }
  }, [turn])
  if (!turn) return null
  return (
    <button
      key={turn.id}
      type="button"
      onClick={() => {
        realtime.dismissTurn()
      }}
      aria-live="assertive"
      className="fixed inset-x-0 top-0 z-80 flex w-full justify-center px-3 pt-safe-3"
    >
      <span className="flex w-full max-w-md animate-slap items-center gap-3 rounded-card border-2 border-ink bg-lamp px-4 py-3 text-ink shadow-edge-lamp-deep">
        <BellRing aria-hidden className="size-7 shrink-0 animate-shake" />
        <span className="flex flex-1 flex-col items-start text-start">
          <span className="font-display text-28 leading-none">دورك!</span>
          <span className="text-14 font-semibold">{turn.text}</span>
        </span>
      </span>
    </button>
  )
}

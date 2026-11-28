import { useEffect } from 'react'
import { BellRing } from 'lucide-react'
import { realtime, useRealtime } from '@/lib/realtime/connection'

/**
 * The «دورك!» sign — shown when a turn notification lands on your
 * player channel. A tap (or 3.5s) clears it; the buzz and chime already fired
 * in `alertTurn`.
 */
export function TurnAlert() {
  const { turn } = useRealtime()

  useEffect(() => {
    if (!turn) return
    const t = window.setTimeout(() => {
      realtime.dismissTurn()
    }, 3500)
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
      <span className="tin flex w-full max-w-md animate-slap items-center gap-3 rounded-card px-4 py-3.5 text-ink">
        <BellRing aria-hidden className="size-7 shrink-0 animate-shake text-sumac" />
        <span className="flex flex-1 flex-col items-start gap-0.5 text-start">
          <span className="font-sign text-24 leading-none text-sumac">دورك!</span>
          <span className="text-15 font-semibold">{turn.text}</span>
        </span>
      </span>
    </button>
  )
}

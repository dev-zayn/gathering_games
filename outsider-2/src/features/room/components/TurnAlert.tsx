import { useEffect } from 'react'
import { BellRing } from 'lucide-react'
import { realtime, useRealtime } from '@/lib/realtime/connection'

/** «دورك»: a sticker slapped at the top of the screen when the table starts waiting on this phone, gone after a moment or a tap. */
export function TurnAlert() {
  const { turn } = useRealtime()
  useEffect(() => {
    if (!turn) return
    const t = window.setTimeout(() => {
      realtime.dismissTurn()
    }, 2200)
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
      className="fixed inset-x-0 top-0 z-80 flex justify-center px-3 pt-safe-3"
    >
      <span className="flex animate-slap items-center gap-2.5 rounded-full border-[2.5px] border-ink bg-saffron py-2 ps-3 pe-5 shadow-sticker" style={{ rotate: '-2deg' }}>
        <BellRing aria-hidden className="size-5 text-ink" />
        <span className="font-display text-17 leading-none text-ink">{turn.text}</span>
      </span>
    </button>
  )
}

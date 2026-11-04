import { useEffect } from 'react'
import { BellRing } from 'lucide-react'
import { realtime, useRealtime } from '@/lib/realtime/connection'

/**
 * «دورك»: a small decree dropped at the top of the screen when the court
 * starts waiting on this phone, gone after a moment or a tap.
 */
export function TurnAlert() {
  const { turn } = useRealtime()

  useEffect(() => {
    if (!turn) return
    const t = window.setTimeout(() => {
      realtime.dismissTurn()
    }, 1800)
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
      <span className="flex animate-lay-down items-center gap-2.5 rounded-full border border-gold/60 bg-velvet-raised py-2 ps-3 pe-5 shadow-slab">
        <BellRing aria-hidden className="size-5 text-gold-lit" />
        <span className="text-16 leading-none font-bold text-gold-lit">{turn.text}</span>
      </span>
    </button>
  )
}

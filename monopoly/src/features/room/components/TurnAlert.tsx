import { useEffect, useState } from 'react'
import { BellRing } from 'lucide-react'
import { useBusy } from '@/features/monopoly/fx/busy-store'
import { viewOf } from '@/features/room/hooks/use-room'
import { realtime, useRealtime } from '@/lib/realtime/connection'
import { alertTurn } from '@/lib/turn-alert'

/**
 * «دورك»: a small decree dropped at the top of the screen when the court
 * starts waiting on this phone, gone after a moment or a tap. It waits for the
 * theatre to catch up: the words name where the dice landed («تشتري …؟»), so
 * they must not come down while the dice are still in the air.
 */
export function TurnAlert() {
  const { turn, room } = useRealtime()
  const busy = useBusy(viewOf(room, 'monopoly'))
  /** The alert that has come down: once up, a new event playing does not take it away. */
  const [lit, setLit] = useState<number | null>(null)
  if (turn && !busy && lit !== turn.id) setLit(turn.id)
  const up = turn !== null && lit === turn.id

  useEffect(() => {
    if (!up) return
    alertTurn(turn.text)
    const t = window.setTimeout(() => {
      realtime.dismissTurn()
    }, 1800)
    return () => {
      window.clearTimeout(t)
    }
  }, [up, turn])

  if (!up) return null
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

import type { MonopolyView } from '@shared/protocol'
import { realtime } from '@/lib/realtime/connection'
import { lastRoll } from './lib/status-line'
import { RollKey } from './RollKey'

/** The turn's roll: the hero key, and over it what it is waiting on or that a double gave another go. */
export function RollDeck({ view, now }: { view: MonopolyView; now: number }) {
  const heldUntil = view.can.rollHeldUntil
  const locked = heldUntil > now
  const again = lastRoll(view)?.doubles === true
  return (
    <div className="flex flex-col items-center gap-1.5">
      {locked && <p className="rounded-full bg-paper-ink/85 px-3 py-1 text-13 font-semibold text-paper-lit">صاحب الملك يطلب الإيجار…</p>}
      {!locked && again && <p className="animate-celebrate rounded-full gold-face px-3 py-1 font-decree text-15 leading-tight text-gold-ink">دبل! عندك رمية ثانية</p>}
      <RollKey
        now={now}
        heldUntil={heldUntil}
        onRoll={() => {
          realtime.act({ type: 'roll' })
        }}
      />
    </div>
  )
}

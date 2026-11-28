import { WifiOff } from 'lucide-react'
import type { Status } from '@/lib/realtime/connection'

/**
 * «نرجع نتصل…» when the line drops, so a frozen screen is never a mystery.
 * Nothing while online: a pill there would crowd the bar's keys.
 */
export function ConnectionPill({ status }: { status: Status }) {
  if (status === 'open' || status === 'idle') return null
  return (
    <span role="status" className="flex animate-blink items-center gap-1.5 rounded-full border-2 border-ink bg-blood px-2.5 pt-0.5 font-display text-14 leading-snug text-paper-lit">
      <WifiOff aria-hidden className="size-3.5" />
      نرجع نتصل…
    </span>
  )
}

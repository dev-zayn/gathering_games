import { WifiOff } from 'lucide-react'
import { PixelTag } from '@/components/game/PixelTag'
import type { Status } from '@/lib/realtime/connection'

/**
 * RECONNECTING… when the line drops, so a frozen screen is never a mystery.
 * Nothing while online: a pill there would crowd the marquee's keys.
 */
export function ConnectionPill({ status }: { status: Status }) {
  if (status === 'open') return null
  return (
    <span role="status" className="flex animate-blink items-center gap-1.5 rounded-full border-2 border-plasma/50 px-2.5 py-1 text-plasma">
      <WifiOff aria-hidden className="size-3.5" />
      <PixelTag className="text-9">RECONNECTING</PixelTag>
    </span>
  )
}

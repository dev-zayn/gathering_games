import { WifiOff } from 'lucide-react'
import type { Status } from '@/lib/realtime/connection'

/** Said only when the line drops («دا نرجع نتصل…»), so a frozen stall is never a mystery. */
export function ConnectionPill({ status }: { status: Status }) {
  if (status === 'open') return null
  return (
    <span role="status" className="flex animate-pop items-center gap-1.5 rounded-control border-2 border-ink bg-cream px-2.5 pt-1 font-sign text-15 leading-none text-sumac shadow-sticker-sm">
      <WifiOff aria-hidden className="size-4" />
      دا نرجع نتصل…
    </span>
  )
}

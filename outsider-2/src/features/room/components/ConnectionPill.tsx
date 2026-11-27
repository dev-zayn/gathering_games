import { WifiOff } from 'lucide-react'
import type { Status } from '@/lib/realtime/connection'

/** Shown only while the room's line is down, so a still room is never a mystery. */
export function ConnectionPill({ status }: { status: Status }) {
  if (status === 'open' || status === 'idle') return null
  return (
    <span role="status" className="flex animate-breathe items-center gap-1.5 self-center rounded-full border-2 border-ink bg-pome-soft px-3 py-1 text-12 font-bold text-pome-deep">
      <WifiOff aria-hidden className="size-3.5" />
      {status === 'connecting' ? 'دا نتصل…' : 'انقطع الخط، دا نرجع…'}
    </span>
  )
}

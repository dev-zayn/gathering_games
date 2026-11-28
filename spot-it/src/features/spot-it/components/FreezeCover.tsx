import { IceBlock } from '@/art/IceBlock'
import { useCountdown } from '../hooks/use-countdown'

interface Props {
  until: number
  clockOffset: number
}

/** A wrong tap's freeze over your trays: a block off the ice seller's cart till it thaws. */
export function FreezeCover({ until, clockOffset }: Props) {
  const secs = useCountdown(until, clockOffset)
  if (secs <= 0) return null
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-1 rounded-card bg-ice/55 text-center">
      <IceBlock className="size-36 animate-ice-drop" />
      <p className="rounded-control border-2 border-ink bg-ice px-3 pt-1.5 pb-0.5 font-sign text-22 text-ink shadow-sticker-sm">
        غلط! انجمدت <span dir="ltr">{String(secs)}</span>
      </p>
    </div>
  )
}

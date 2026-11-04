import { useState } from 'react'
import { cn } from '@/lib/utils'

interface Props {
  until: number
  now: number
  className?: string
}

/**
 * A burning fuse down to `until`, its whole length what was left when `until`
 * last changed: an auction's fuse grows back every time a bid lands.
 */
export function Fuse({ until, now, className }: Props) {
  const [mark, setMark] = useState({ until, total: Math.max(1, until - now) })
  if (mark.until !== until) setMark({ until, total: Math.max(1, until - now) })
  const left = Math.max(0, until - now)
  const share = Math.min(1, left / mark.total)
  const late = left < 5000
  return (
    <div
      role="timer"
      aria-label={`${String(Math.ceil(left / 1000))} ثانية`}
      className={cn('h-2 overflow-hidden rounded-full border border-hairline-strong bg-velvet-deep', className)}
    >
      <div
        className={cn('h-full origin-right rounded-full transition-transform duration-300 ease-linear', late ? 'crimson-face' : 'gold-face')}
        style={{ transform: `scaleX(${String(share)})` }}
      />
    </div>
  )
}

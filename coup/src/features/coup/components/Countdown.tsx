import { useEffect } from 'react'
import { sound } from '@/lib/miniapp'
import { cn } from '@/lib/utils'

interface Props {
  /** The deadline and now, both on the host's clock. */
  until: number
  now: number
  /** The whole of the decision, to draw the share left. */
  total: number
  className?: string
}

/** A gold fuse burning down to the decision's deadline; the last five seconds turn crimson. */
export function Countdown({ until, now, total, className }: Props) {
  const left = Math.max(0, until - now)
  const share = Math.min(1, left / total)
  const late = left < 5000
  const second = Math.ceil(left / 1000)

  // The last seconds of a decision are heard.
  useEffect(() => {
    if (late && second > 0) sound('tick')
  }, [late, second])

  return (
    <div role="timer" aria-label={`${String(Math.ceil(left / 1000))} ثانية`} className={cn('h-1 overflow-hidden rounded-full bg-hairline', className)}>
      <div
        className={cn('h-full origin-right rounded-full transition-transform duration-300 ease-linear', late ? 'bg-crimson-lit' : 'gold-face')}
        style={{ transform: `scaleX(${String(share)})` }}
      />
    </div>
  )
}

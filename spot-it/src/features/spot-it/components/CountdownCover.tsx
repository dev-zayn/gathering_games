import type { ReactNode } from 'react'
import { useCountdown } from '../hooks/use-countdown'

interface Props {
  until: number
  clockOffset: number
  /** Over the digits: between potato deals, who lost the last (`DealNote`). */
  children?: ReactNode
}

/** Over the face-down deal: 3 · 2 · 1, the same second on every phone (a room's round, a solo run). */
export function CountdownCover({ until, clockOffset, children }: Props) {
  const secs = useCountdown(until, clockOffset)
  if (secs <= 0) return null
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-section bg-background/70 px-6 text-center">
      {children}
      <span key={secs} dir="ltr" className="animate-count-slam font-pixel text-72 text-coin glow-text">
        {String(secs)}
      </span>
      <p className="font-display text-15 font-bold text-ink-soft">جهّز عيونك…</p>
    </div>
  )
}

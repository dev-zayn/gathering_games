import type { ReactNode } from 'react'
import { TinSign } from '@/components/souq/TinSign'
import { useCountdown } from '../hooks/use-countdown'

interface Props {
  until: number
  clockOffset: number
  /** Over the number: between potato deals, who lost the last (`DealNote`). */
  children?: ReactNode
}

/** Over the covered trays: 3 · 2 · 1 on a tin sign, the same second on every phone (a room's round, a solo run). */
export function CountdownCover({ until, clockOffset, children }: Props) {
  const secs = useCountdown(until, clockOffset)
  if (secs <= 0) return null
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 px-6 text-center">
      {children}
      <TinSign key={secs} className="min-w-28 animate-count-slam pt-4 pb-2 text-72">
        <span dir="ltr">{String(secs)}</span>
      </TinSign>
      <p className="rounded-control bg-cream/85 px-3 pt-1 font-sign text-20 text-ink">جهّز عيونك…</p>
    </div>
  )
}

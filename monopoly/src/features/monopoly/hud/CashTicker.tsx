import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Odometer } from './Odometer'

interface Props {
  who: string
  /** What the phone is showing now. */
  cash: number
  className?: string
}

/** A player's purse in the rail: the odometer, with a bump when money lands in it (the theatre says how much). */
export function CashTicker({ who, cash, className }: Props) {
  const [seen, setSeen] = useState({ cash, bumps: 0 })
  if (seen.cash !== cash) setSeen({ cash, bumps: seen.bumps + 1 })
  return (
    <span data-fx={`purse:${who}`} className={cn('inline-flex justify-center', className)}>
      <span key={seen.bumps} className={cn('inline-flex', seen.bumps > 0 && 'animate-bump')}>
        <Odometer value={cash} className="text-gold-lit" />
      </span>
    </span>
  )
}

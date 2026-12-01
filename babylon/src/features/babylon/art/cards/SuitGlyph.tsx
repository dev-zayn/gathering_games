import { cn } from '@/lib/utils'
import { P, SUIT_INK } from '../palette'
import { SUIT_DETAIL, SUIT_PATH } from './suits'
import type { Suit } from '@shared/run/types'

/** A suit's mark in its ink: Shamash's sun, Sin's crescent, Ishtar's star, Marduk's spade.
 *  `detail` adds ivory lines inside it, for a mark drawn big. */
export function SuitGlyph({ suit, detail = false, className }: { suit: Suit; detail?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn('art', className)}>
      <path d={SUIT_PATH[suit]} fill={SUIT_INK[suit]} />
      {detail && (
        <path d={SUIT_DETAIL[suit]} fill="none" stroke={P.ivory} strokeWidth={0.8} strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  )
}

import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface Props {
  /** What sits on it: the game's sign, a tag, the round keys. */
  children?: ReactNode
  className?: string
}

/**
 * The cabinet's marquee across the top of a screen: the cabinet's dark face from
 * under the status bar, a neon tube along its bottom edge. Full bleed: it pulls
 * itself out of the screen's side padding.
 */
export function Marquee({ children, className }: Props) {
  return (
    <header className={cn('relative -mx-4 border-b-2 border-neon/60 bg-cabinet pt-safe-2 shadow-pixel', className)}>
      <div className="flex min-h-14 items-center gap-3 px-4 pb-2">{children}</div>
    </header>
  )
}

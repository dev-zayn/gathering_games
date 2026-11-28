import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface Props {
  /** What hangs from it: a sign, a tag, a key. */
  children?: ReactNode
  className?: string
}

/**
 * The stall's awning across the top of a screen: sumac and cream stripes from
 * under the status bar, a scalloped edge with its ink shadow. Full bleed: it
 * pulls itself out of the screen's side padding.
 */
export function Awning({ children, className }: Props) {
  return (
    <header className={cn('relative -mx-4', className)}>
      <div className="awning pt-safe-2">
        <div className="flex min-h-12 items-center gap-3 px-4 pb-1">{children}</div>
      </div>
      <div aria-hidden className="awning-edge" />
    </header>
  )
}

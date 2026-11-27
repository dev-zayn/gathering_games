import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** The paper the dock's keys sit on, at the bottom, over the safe area. */
export function DockFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section
      aria-label="دورك"
      className={cn('relative z-30 flex shrink-0 animate-rise-in flex-col gap-3 rounded-t-sheet border-t-[2.5px] border-ink paper-grain px-4 pt-3.5 pb-safe-4 shadow-lifted', className)}
    >
      {children}
    </section>
  )
}

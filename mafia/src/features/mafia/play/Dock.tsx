import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** The bottom of a phase's screen, where the thumb is: its keys, or what the room waits on. */
export function Dock({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('relative z-20 mt-auto flex flex-col gap-2 pt-3 pb-safe-4', className)}>{children}</div>
}

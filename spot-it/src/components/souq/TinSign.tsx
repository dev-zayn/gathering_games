import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * A painted tin sign: a cream board in a teal frame, sumac lettering in the
 * sign painter's hand. A mini-game's name, a big word.
 */
export function TinSign({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('tin inline-flex items-center justify-center gap-2 rounded-card px-4 pt-2 pb-1.5 font-sign leading-none text-sumac', className)}>
      {children}
    </div>
  )
}

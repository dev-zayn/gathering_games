import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** A neon sign: a mini-game's name, a big word, lit coin yellow in a dark frame. */
export function Sign({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-card border-2 border-coin bg-screen px-3 py-1.5 font-display font-extrabold leading-none text-coin glow-text shadow-pixel',
        className,
      )}
    >
      {children}
    </div>
  )
}

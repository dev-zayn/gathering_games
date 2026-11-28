import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

const TONES = {
  plain: 'border-rule text-ink',
  coin: 'border-coin text-coin',
  neon: 'border-neon text-neon',
  plasma: 'border-plasma text-plasma',
  success: 'border-success text-success',
} as const

interface Props {
  children: ReactNode
  tone?: keyof typeof TONES
  className?: string
}

/** A score chip on the CRT's black: a count, a deal, a short word. */
export function Tag({ children, tone = 'plain', className }: Props) {
  return (
    <span
      className={cn(
        'relative inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-control border-2 bg-screen px-2.5 font-display text-13 font-bold leading-none shadow-pixel',
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

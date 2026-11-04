import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface CardArtProps {
  className?: string
  style?: CSSProperties
}

/** Every card picture's sheet: 100 × 100, the sign painter's brown outline inherited by whatever does not say otherwise. */
export function CardSvg({ className, style, children }: CardArtProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn('art', className)}
      style={style}
      aria-hidden
      fill="none"
      stroke="#2a1c10"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}

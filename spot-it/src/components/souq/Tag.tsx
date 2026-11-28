import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

const TONES = {
  cream: 'bg-cream text-ink',
  turmeric: 'bg-turmeric text-ink',
  sumac: 'bg-sumac text-cream',
  teal: 'bg-teal text-cream',
  pistachio: 'bg-pistachio text-ink',
  ice: 'bg-ice text-ink',
} as const

interface Props {
  children: ReactNode
  tone?: keyof typeof TONES
  className?: string
}

/** A price tag on its string: a count, a deal, a short word. The hole is on the start side. */
export function Tag({ children, tone = 'cream', className }: Props) {
  return (
    <span
      className={cn(
        'relative inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-control border-2 border-ink ps-5 pe-2.5 pt-1 font-sign text-17 leading-none shadow-sticker-sm',
        TONES[tone],
        className,
      )}
    >
      <span aria-hidden className="absolute start-1.5 top-1/2 size-2 -translate-y-1/2 rounded-full border-2 border-ink bg-jute" />
      {children}
    </span>
  )
}

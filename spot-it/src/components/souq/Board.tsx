import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/** A cream board on the jute, outlined in ink on its hard shadow: a panel. */
export function Board({ className, ...props }: ComponentProps<'section'>) {
  return <section className={cn('paper-grain rounded-card border-[2.5px] border-ink p-4 shadow-sticker', className)} {...props} />
}

import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/** A cabinet panel on the night floor, on its hard pixel shadow. */
export function Panel({ className, ...props }: ComponentProps<'section'>) {
  return <section className={cn('rounded-card border-2 border-hairline bg-card p-4 shadow-pixel', className)} {...props} />
}

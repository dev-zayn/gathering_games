import { cn } from '@/lib/utils'

/** An emoji as a picture on a key or a sheet, on its hard ink shadow. */
export function Emoji({ glyph, className }: { glyph: string; className?: string }) {
  return (
    <span aria-hidden className={cn('leading-none drop-sticker select-none', className)}>
      {glyph}
    </span>
  )
}

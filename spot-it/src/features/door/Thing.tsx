import { drawThing } from '@/art/symbols'
import { cn } from '@/lib/utils'

/** One of the market's things by its slug, as a picture on a key; nothing until it is drawn. */
export function Thing({ slug, className }: { slug: string; className?: string }) {
  return drawThing(slug, { className: cn('drop-sticker', className) })
}

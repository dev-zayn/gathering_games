import { cn } from '@/lib/utils'
import { LION } from '../keepers/beasts'
import { Relief } from '../Relief'
import { GOLD } from '../tones'

/** One lion of the Processional Way, walking left in gold relief, on nothing: a band repeats it.
 *  viewBox 96 × 81 (the keeper's square cropped to the lion, its feet on the bottom edge). */
export function LionFrieze({ className }: { className?: string }) {
  return (
    <svg viewBox="2 5 96 81" aria-hidden className={cn('art', className)}>
      <Relief figure={LION} tone={GOLD} />
    </svg>
  )
}

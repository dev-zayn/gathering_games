import { cn } from '@/lib/utils'
import { Face } from '../art/faces/Face'
import type { Mood } from '../art/faces/moods'

interface Props {
  look: number
  mood?: Mood
  className?: string
}

/** A seat's face as a small round sticker, for a line of words. */
export function MiniFace({ look, mood = 'calm', className }: Props) {
  return (
    <span className={cn('inline-block size-9 shrink-0 overflow-hidden rounded-full border-2 border-ink bg-paper', className)}>
      <Face look={look} mood={mood} className="size-full" />
    </span>
  )
}

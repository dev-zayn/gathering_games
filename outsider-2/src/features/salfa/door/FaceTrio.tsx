import { cn } from '@/lib/utils'
import { Face } from '../art/faces/Face'

const TRIO = [
  { look: 5, mood: 'smug', size: 'size-13' },
  { look: 7, mood: 'happy', size: 'size-16 z-10' },
  { look: 11, mood: 'talk', size: 'size-13' },
] as const

/** Three of the cast shoulder to shoulder, the middle one in front: friends round one game. */
export function FaceTrio({ className }: { className?: string }) {
  return (
    <span dir="ltr" className={cn('flex items-end -space-x-3', className)}>
      {TRIO.map((f) => (
        <span key={f.look} className={cn('relative shrink-0 overflow-hidden rounded-full border-[2.5px] border-ink bg-paper shadow-sticker-sm', f.size)}>
          <Face look={f.look} mood={f.mood} className="size-full" />
        </span>
      ))}
    </span>
  )
}

import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

/** How much of a set is in hand: a pip per deed, a star for the whole set. */
export function GroupPips({ have, of, color }: { have: number; of: number; color: string }) {
  const pips = Array.from({ length: of }, (_, i) => i)
  return (
    <span role="img" aria-label={`${String(have)} من ${String(of)}`} dir="ltr" className="flex items-center gap-1">
      {pips.map((i) => (
        <span key={i} className={cn('size-2.5 rounded-full border border-paper-ink/60', i >= have && 'bg-paper-deep')} style={i < have ? { backgroundColor: color } : undefined} />
      ))}
      {have === of && <Star aria-label="المجموعة كاملة" className="ms-0.5 size-4 fill-gold stroke-gold-deep" />}
    </span>
  )
}

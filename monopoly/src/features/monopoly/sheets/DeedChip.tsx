import { Check } from 'lucide-react'
import { deedAt } from '@shared/data/board'
import { Landmark } from '@/features/monopoly/art/landmarks'
import { Hotel, House } from '@/features/monopoly/art/props'
import { cn } from '@/lib/utils'
import { folderOfTile } from '../lib/holdings'

interface Props {
  tile: number
  level?: number
  mortgaged?: boolean
  onClick?: () => void
  /** Picked in an offer. */
  picked?: boolean
  className?: string
}

/** A deed folded small: the colour band, the name in the registrar's hand, its buildings, and a stamp if it's mortgaged. */
export function DeedChip({ tile, level = 0, mortgaged, onClick, picked, className }: Props) {
  const deed = deedAt(tile)
  const set = folderOfTile(tile)
  if (!deed || !set) return null
  const Tag = onClick ? 'button' : 'span'
  return (
    <Tag
      {...(onClick ? { type: 'button' as const, onClick, 'aria-pressed': picked } : {})}
      className={cn(
        'relative flex min-h-13 min-w-0 flex-col overflow-hidden rounded-control border border-paper-soft/50 bg-paper-lit text-paper-ink shadow-key transition outline-none',
        onClick && 'focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-0.5 active:shadow-key-pressed',
        picked && 'border-gold-deep bg-gold-lit/50 ring-3 ring-gold',
        className,
      )}
    >
      <span className={cn('h-2.5 shrink-0', mortgaged && 'opacity-40')} style={{ backgroundColor: set.color }} />
      <span className="flex flex-1 items-center justify-center gap-1 px-1 py-1 text-center font-deed text-13 leading-tight font-bold">
        <Landmark id={deed.art} className={cn('size-8 shrink-0', mortgaged && 'opacity-40 grayscale')} />
        <span className="min-w-0">{deed.name}</span>
      </span>
      {level > 0 && (
        <span dir="ltr" className="flex justify-center gap-px pb-1">
          {level === 5 ? <Hotel className="size-4" /> : Array.from({ length: level }, (_, i) => <House key={`h-${String(i)}`} className="size-3.5" />)}
        </span>
      )}
      {mortgaged && <span className="mx-auto mb-1 -rotate-3 rounded-sm border border-crimson px-1 font-deed text-11 leading-tight font-bold text-crimson">مرهونة</span>}
      {picked && (
        <span className="absolute end-0.5 top-0.5 grid size-5 place-items-center rounded-full border border-gold-deep gold-face text-gold-ink shadow-key">
          <Check className="size-3.5" />
        </span>
      )}
    </Tag>
  )
}

import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Portrait } from './Portrait'

interface Props {
  seat: number
  name: string
  crowned?: 'new' | 'worn' | false
  /** Pinned on the plate's corner: their crowns, their votes. */
  tag?: ReactNode
  /** `sm` for a full table: the name smaller. */
  size?: 'md' | 'sm'
  className?: string
}

/** A contestant at their podium: their portrait in its light, their name on the podium's plate. */
export function ContestantTile({ seat, name, crowned = false, tag, size = 'md', className }: Props) {
  return (
    <span className={cn('relative flex min-w-0 flex-col items-center', className)}>
      <Portrait seat={seat} crowned={crowned} className="w-11/12" />
      <span
        className={cn(
          '-mt-2 w-full truncate rounded-control border-2 border-ink bg-cream px-1 pt-0.5 text-center font-display leading-snug text-ink shadow-card',
          size === 'sm' ? 'text-12' : 'text-15',
        )}
      >
        {name}
      </span>
      {tag && <span className="absolute -end-1 -top-1">{tag}</span>}
    </span>
  )
}

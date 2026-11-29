import { cn } from '@/lib/utils'
import { Contestant } from '../art/Contestant'
import { Crown } from '../art/Crown'
import { lookOf } from '../data/contestant-looks'

interface Props {
  seat: number
  /** The crown on their head: dropped on with a bounce when it is new. */
  crowned?: 'new' | 'worn' | false
  className?: string
}

/** A contestant in their podium's light: a round window, them smiling in it, the crown on top when they have it. */
export function Portrait({ seat, crowned = false, className }: Props) {
  const look = lookOf(seat)
  return (
    <span className={cn('relative block aspect-square', className)}>
      <span className="absolute inset-0 overflow-hidden rounded-full border-2 border-ink" style={{ backgroundColor: look.light }}>
        <Contestant look={look} beaming={!!crowned} className="absolute inset-x-0 -bottom-1 mx-auto w-11/12" />
      </span>
      {crowned && <Crown className={cn('absolute inset-x-0 -top-1/3 mx-auto w-3/5', crowned === 'new' ? 'animate-crown-drop' : '-rotate-6')} />}
    </span>
  )
}

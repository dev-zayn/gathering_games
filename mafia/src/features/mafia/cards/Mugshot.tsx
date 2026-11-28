import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Suspect } from '../art/Suspect'
import type { Look } from '../data/suspect-looks'

interface Props {
  look: Look
  name: string
  /** Out of the game: the photo struck through in red. */
  out?: boolean
  asleep?: boolean
  /** Pinned over the photo's corner: a role, a count. */
  tag?: ReactNode
  /** `sm` for five across a phone: the name smaller. */
  size?: 'md' | 'sm'
  className?: string
}

/** A player's photograph on its print: the mugshot, their name written under it. */
export function Mugshot({ look, name, out = false, asleep = false, tag, size = 'md', className }: Props) {
  return (
    <figure className={cn('relative flex min-w-0 flex-col rounded-paper bg-paper-lit p-1 shadow-paper', className)}>
      <div className="relative overflow-hidden rounded-paper">
        <Suspect look={look} asleep={asleep} className={cn('aspect-square w-full', out && 'opacity-45')} />
        {out && (
          <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full">
            <path d="M14 14 L86 86 M86 14 L14 86" className="stroke-blood" strokeWidth={9} strokeLinecap="round" />
          </svg>
        )}
      </div>
      <figcaption className={cn('truncate px-0.5 pt-0.5 text-center font-display leading-snug text-ink', size === 'sm' ? 'text-12' : 'text-15', out && 'text-ink-faint line-through')}>{name}</figcaption>
      {tag && <span className="absolute -end-1.5 -top-1.5">{tag}</span>}
    </figure>
  )
}

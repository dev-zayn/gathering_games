import { cva, type VariantProps } from 'class-variance-authority'
import { ROLE_LATIN, ROLE_NAMES } from '@shared/data/names'
import type { CoupRole } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { ROLE_STYLE } from '../lib/roles'
import { Emblem } from './Emblem'

const card = cva(
  'relative isolate flex aspect-5/7 shrink-0 flex-col items-center overflow-hidden rounded-court border bg-radial to-transparent to-70% shadow-court',
  {
    variants: {
      size: {
        /** A lost card on a seat: the emblem alone. */
        sm: 'w-7 justify-center p-1',
        /** A card in the hand. */
        md: 'w-24 justify-between px-2 pt-4 pb-2.5',
        /** A card shown to the whole table, or picked in a choice. */
        lg: 'w-32 justify-between px-2.5 pt-5 pb-3',
      },
    },
    defaultVariants: { size: 'md' },
  },
)

interface Props extends VariantProps<typeof card> {
  role: CoupRole
  /** Face up and lost: greyed, a crimson bar through it. */
  dead?: boolean
  className?: string
}

/** A court card's face: the character's ground and emblem, a gold frame, its name and its Latin crest. */
export function CourtCard({ role, size, dead = false, className }: Props) {
  const style = ROLE_STYLE[role]
  const small = size === 'sm'
  return (
    <div role="img" aria-label={dead ? `${ROLE_NAMES[role]} (خسرانة)` : ROLE_NAMES[role]} className={cn(card({ size }), style.ground, style.glow, style.border, dead && 'opacity-80 saturate-50', className)}>
      {!small && <span aria-hidden className="absolute inset-1 -z-10 rounded-control border border-gold/25" />}
      <Emblem role={role} className={small ? 'w-full' : 'w-3/5 drop-shadow-lg'} />
      {!small && (
        <span className="flex flex-col items-center gap-0.5">
          <span className={cn('font-decree leading-none font-bold text-ink', size === 'lg' ? 'text-18' : 'text-15')}>{ROLE_NAMES[role]}</span>
          <span className={cn('font-crest text-9 leading-none font-bold tracking-widest', style.text)}>{ROLE_LATIN[role]}</span>
        </span>
      )}
      {dead && <span aria-hidden className="absolute inset-x-0 top-1/2 h-0.5 -rotate-35 bg-crimson-lit" />}
    </div>
  )
}

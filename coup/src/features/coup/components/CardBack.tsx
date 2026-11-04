import { cva, type VariantProps } from 'class-variance-authority'
import { Crown } from '@/components/art/Crown'
import { cn } from '@/lib/utils'

const back = cva('relative grid aspect-5/7 shrink-0 place-items-center overflow-hidden rounded-court border border-gold/35 court-back shadow-court', {
  variants: {
    size: {
      sm: 'w-7',
      md: 'w-24',
      lg: 'w-32',
    },
  },
  defaultVariants: { size: 'md' },
})

interface Props extends VariantProps<typeof back> {
  className?: string
}

/** A court card face down: the gold lattice on black velvet, the crown at its heart, a glint crossing it. */
export function CardBack({ size, className }: Props) {
  const small = size === 'sm'
  return (
    // A picture, not text: the glint runs left to right whatever the page.
    <div role="img" aria-label="ورقة مقلوبة" dir="ltr" className={cn(back({ size }), className)}>
      {!small && <span aria-hidden className="absolute inset-1 rounded-control border border-gold/20" />}
      <span aria-hidden className="pointer-events-none absolute inset-y-0 -start-1/2 w-1/3 animate-glint bg-linear-to-r from-transparent via-gold-lit/15 to-transparent" />
      {small ? (
        <Crown className="w-3.5 opacity-90" />
      ) : (
        <span className="grid size-11 place-items-center rounded-full border border-gold/40 bg-palace/70">
          <Crown className="w-7" />
        </span>
      )}
      {!small && <span className="absolute bottom-2 font-crest text-9 font-bold tracking-widest text-gold/70">COUP</span>}
    </div>
  )
}

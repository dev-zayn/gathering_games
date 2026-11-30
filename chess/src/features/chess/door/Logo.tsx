import { cn } from '@/lib/utils'
import { Crown } from '../art/props'

/** «كش ملك» cut in brass, a small crown tipped on its last letter. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('relative inline-flex items-end', className)}>
      <span
        className="font-decree leading-none text-transparent [-webkit-text-stroke:0.06em_#24160b] [paint-order:stroke_fill]"
        style={{
          backgroundImage: 'linear-gradient(180deg, #fff1c4 0%, #f2cd7a 35%, #d6a64a 60%, #9c7428 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          filter: 'drop-shadow(0 3px 0 #24160b) drop-shadow(0 10px 14px rgb(0 0 0 / 0.55))',
        }}
      >
        كش ملك
      </span>
      <Crown className="absolute -top-[0.3em] start-[0.06em] size-[0.45em] -rotate-12" />
    </span>
  )
}

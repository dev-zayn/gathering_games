import { cn } from '@/lib/utils'
import { Tile } from '../art'

/** «الدومينو» in ivory with a dark outline, warm under the bulbs, a double-six lying under it. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('relative inline-flex flex-col items-center', className)}>
      <span
        className="font-decree leading-[1.3] whitespace-nowrap text-transparent [-webkit-text-stroke:0.07em_#0b1515] [paint-order:stroke_fill]"
        style={{
          backgroundImage: 'linear-gradient(180deg, #fffbf1 0%, #f7f1e3 48%, #f5b942 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          filter: 'drop-shadow(0 4px 0 #0b1515) drop-shadow(0 12px 16px rgb(0 0 0 / 0.55))',
        }}
      >
        الدومينو
      </span>
      <span aria-hidden dir="ltr" className="-mt-[0.08em] flex gap-[0.08em]">
        <Tile a={6} b={6} className="h-[0.36em] w-[0.72em]" />
        <Tile a={3} b={3} className="h-[0.36em] w-[0.72em]" />
      </span>
    </span>
  )
}

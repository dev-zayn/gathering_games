import { cn } from '@/lib/utils'
import { Sunburst } from '../art/props'

/** «اليد الذهبية» in gold leaf on black lacquer, a sunburst set over it. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('relative inline-flex flex-col items-center', className)}>
      <Sunburst className="mb-[-0.12em] size-[0.5em]" />
      <span
        className="font-decree leading-[1.05] text-transparent [-webkit-text-stroke:0.07em_#0b0b0d] [paint-order:stroke_fill]"
        style={{
          backgroundImage: 'linear-gradient(180deg, #fff6d8 0%, #f3dc96 35%, #d9b45a 62%, #9a7630 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          filter: 'drop-shadow(0 3px 0 #0b0b0d) drop-shadow(0 10px 14px rgb(0 0 0 / 0.55))',
        }}
      >
        اليد الذهبية
      </span>
    </span>
  )
}

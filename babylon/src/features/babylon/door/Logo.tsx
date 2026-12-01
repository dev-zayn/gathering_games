import { cn } from '@/lib/utils'
import { Rosette } from '../art/props'

/** «جنجفة بابل» in glazed gold on the gate's lapis, a rosette set over it. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('relative inline-flex flex-col items-center', className)}>
      <Rosette className="mb-[-0.12em] size-[0.5em]" />
      <span
        className="font-decree leading-[1.05] text-transparent [-webkit-text-stroke:0.07em_#0a1533] [paint-order:stroke_fill]"
        style={{
          backgroundImage: 'linear-gradient(180deg, #fff3c4 0%, #f7d978 35%, #e2b13c 62%, #a8741b 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          filter: 'drop-shadow(0 3px 0 #0a1533) drop-shadow(0 10px 14px rgb(0 0 0 / 0.55))',
        }}
      >
        جنجفة بابل
      </span>
    </span>
  )
}

import { cn } from '@/lib/utils'
import { Emblem } from '../art/props'

/** «معركة الأساطيل» in stencil yellow on steel, the emblem set over it. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('relative inline-flex flex-col items-center', className)}>
      <Emblem className="mb-[-0.05em] size-[0.9em]" />
      <span
        className="font-decree leading-[1.3] whitespace-nowrap text-transparent [-webkit-text-stroke:0.06em_#0a0e10] [paint-order:stroke_fill]"
        style={{
          backgroundImage: 'linear-gradient(180deg, #fff4c2 0%, #ffe07a 30%, #f0c232 60%, #9c7a12 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          filter: 'drop-shadow(0 3px 0 #0a0e10) drop-shadow(0 10px 14px rgb(0 0 0 / 0.6))',
        }}
      >
        معركة الأساطيل
      </span>
    </span>
  )
}

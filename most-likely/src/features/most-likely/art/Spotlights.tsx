import { cn } from '@/lib/utils'

/**
 * Two spotlights from the rig above, their beams swinging slowly across the
 * stage, out of step. Behind everything, never catching a tap.
 */
export function Spotlights({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <span className="absolute -top-4 bottom-0 start-1/8 w-3/5 origin-top animate-sway beam" />
      <span className="absolute -top-4 bottom-0 end-1/8 w-3/5 origin-top animate-sway beam" style={{ animationDelay: '-3.5s' }} />
    </div>
  )
}

import { cn } from '@/lib/utils'

/**
 * Rain over a scene: one tall layer of streaks sliding down a tile a beat, so
 * the loop is seamless and costs the compositor only. Behind everything,
 * never catching a tap.
 */
export function Rain({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <div className="absolute inset-x-0 -top-40 bottom-0 animate-rain rain-streaks" />
    </div>
  )
}

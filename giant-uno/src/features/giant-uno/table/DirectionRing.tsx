import { cn } from '@/lib/utils'

/**
 * The ring round the pile, turning the way play goes: clockwise down the
 * seats, the other way after a reverse. Turned as one element, never inside
 * the SVG (an animation inside an SVG makes a layer even when paused).
 */
export function DirectionRing({ dir }: { dir: 1 | -1 }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute size-64 short:size-56', dir === 1 ? 'animate-turn' : 'animate-turn-back')}>
      <svg viewBox="0 0 100 100" className={cn('size-full', dir === -1 && '-scale-x-100')}>
        <circle cx="50" cy="50" r="46" fill="none" stroke="var(--cream)" strokeOpacity="0.28" strokeWidth="1.6" strokeDasharray="5 4" />
        <path d="M 46 0.5 L 54 4 L 46 7.5 Z" fill="var(--cream)" fillOpacity="0.7" />
        <path d="M 54 99.5 L 46 96 L 54 92.5 Z" fill="var(--cream)" fillOpacity="0.7" />
      </svg>
    </div>
  )
}

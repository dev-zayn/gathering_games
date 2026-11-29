import { cn } from '@/lib/utils'

interface Props {
  /** Bulbs along the long edges and along the short ones. */
  across?: number
  down?: number
  className?: string
}

type Spot = readonly [x: number, y: number]

/** Points round a box's edge in percent: the corners, then evenly along each side. */
function ring(across: number, down: number): Spot[] {
  const spots: Spot[] = []
  for (let i = 0; i <= across; i++) spots.push([(i / across) * 100, 0], [(i / across) * 100, 100])
  for (let j = 1; j < down; j++) spots.push([0, (j / down) * 100], [100, (j / down) * 100])
  return spots
}

/**
 * The bulbs round a marquee: every other one in one set, the rest in another,
 * and the two sets taking turns to blink. Only the two sets animate, never a
 * bulb on its own: two layers for the compositor, however many bulbs.
 */
export function Bulbs({ across = 12, down = 4, className }: Props) {
  const spots = ring(across, down)
  const sets = [spots.filter((_, i) => i % 2 === 0), spots.filter((_, i) => i % 2 === 1)]
  return (
    <span aria-hidden className={cn('pointer-events-none absolute inset-0', className)}>
      {sets.map((set, k) => (
        <span key={k === 0 ? 'even' : 'odd'} className="absolute inset-0 animate-twinkle" style={{ animationDelay: k === 0 ? '0ms' : '600ms' }}>
          {set.map(([x, y]) => (
            <span key={`${String(x)}-${String(y)}`} className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 bulb" style={{ left: `${String(x)}%`, top: `${String(y)}%` }} />
          ))}
        </span>
      ))}
    </span>
  )
}

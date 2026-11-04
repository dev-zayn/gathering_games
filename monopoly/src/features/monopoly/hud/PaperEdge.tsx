import { cn } from '@/lib/utils'

// A strip torn off an old note: a little uneven, the same on every phone.
const TEETH = 48
const POINTS = Array.from({ length: TEETH + 1 }, (_, i) => {
  const wobble = (Math.sin(i * 12.9898) * 43758.5453) % 1
  const y = i % 2 === 0 ? 6 + wobble : 2 + wobble * 1.5
  return `${String((i / TEETH) * 480)},${y.toFixed(1)}`
})
const TORN = `M0,10 L${POINTS.join(' L')} L480,10 Z`

/** The torn top edge of a paper strip: sits above it, flush. */
export function PaperEdge({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 480 10" preserveAspectRatio="none" aria-hidden className={cn('block h-2 w-full fill-paper', flip && '-scale-y-100', className)}>
      <path d={TORN} />
    </svg>
  )
}

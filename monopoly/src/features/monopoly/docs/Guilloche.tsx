import { cn } from '@/lib/utils'

/** One band of a banknote's rope-work: strands of the same wave, each a step out of phase with the last. */
function band(radius: number, amp: number, lobes: number, strands: number): string {
  const steps = lobes * 8
  let d = ''
  for (let k = 0; k < strands; k++) {
    const phase = (k / strands) * Math.PI * 2
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2
      const r = radius + amp * Math.sin(lobes * t + phase)
      d += `${i === 0 ? 'M' : 'L'}${(100 + r * Math.cos(t)).toFixed(1)} ${(100 + r * Math.sin(t)).toFixed(1)}`
    }
  }
  return d
}

const ROPE = band(82, 13, 28, 6) + band(50, 11, 18, 6) + band(22, 9, 9, 5)

/** Fine lathe-work behind a document's words. Square, ink only: set its size and its opacity from outside. */
export function Guilloche({ color = '#6b5536', className }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={cn('art', className)} aria-hidden fill="none" stroke={color} strokeWidth="0.3">
      <path d={ROPE} />
      <circle cx="100" cy="100" r="97" />
      <circle cx="100" cy="100" r="66" />
      <circle cx="100" cy="100" r="36" />
    </svg>
  )
}

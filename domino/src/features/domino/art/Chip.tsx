import { cn } from '@/lib/utils'
import { INK, TONES } from './palette'

/** A seat's mark: a chip of its chalk colour, cut like a stone in the terrazzo, with a pip per seat. */
export function Chip({ tone, pips = 1, className }: { tone: number; pips?: number; className?: string }) {
  const t = TONES[tone % 4] ?? TONES[0]
  const dots = [
    [50, 50],
    [36, 36, 64, 64],
    [34, 34, 50, 50, 66, 66],
    [36, 36, 64, 36, 36, 64, 64, 64],
  ][Math.max(0, Math.min(3, pips - 1))] ?? [50, 50]
  const at: [number, number][] = []
  for (let i = 0; i < dots.length; i += 2) at.push([dots[i] ?? 50, dots[i + 1] ?? 50])
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <path d="M50 6L82 16L95 48L84 82L50 95L17 84L5 50L16 17Z" fill={t.deep} />
      <path d="M50 4L81 13L93 45L82 78L50 90L18 80L7 46L18 14Z" fill={t.base} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M22 30L30 18L50 12" stroke={t.lit} strokeWidth="6" strokeLinecap="round" fill="none" />
      {at.map(([x, y]) => (
        <circle key={`${String(x)}-${String(y)}`} cx={x} cy={y - 2} r="7" fill={INK} opacity="0.82" />
      ))}
    </svg>
  )
}

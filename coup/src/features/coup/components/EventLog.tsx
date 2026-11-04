import type { CoupLine } from '@shared/protocol'
import { cn } from '@/lib/utils'

const TONE: Record<CoupLine['tone'], string> = {
  you: 'text-gold-lit',
  hit: 'text-crimson-lit',
  plain: 'text-ink-soft',
}

/** The court's whispers: what just happened, newest on top, the older ones fading. */
export function EventLog({ lines }: { lines: CoupLine[] }) {
  const shown = lines.slice(0, 3)
  if (shown.length === 0) return null
  return (
    <ol aria-label="شصار" aria-live="polite" className="flex flex-col gap-0.5 px-1">
      {shown.map((l, i) => (
        <li key={l.n} className={cn('animate-rise-in truncate text-13', TONE[l.tone], i === 0 ? 'font-semibold' : i === 1 ? 'opacity-70' : 'opacity-40')}>
          {l.text}
        </li>
      ))}
    </ol>
  )
}

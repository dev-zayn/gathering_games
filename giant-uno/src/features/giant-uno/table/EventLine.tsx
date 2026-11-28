import { useEffect } from 'react'
import type { UnoLine, UnoView } from '@shared/protocol'
import { haptic } from '@/lib/miniapp'
import { cn } from '@/lib/utils'

const TONES: Record<UnoLine['tone'], string> = {
  you: 'bg-gold text-ink',
  hit: 'bg-suit-red text-paper',
  plain: 'bg-cream text-ink',
}

/** What just happened, on a tag under the pile: gold for your move, red when it lands on you. */
export function EventLine({ view }: { view: UnoView }) {
  const latest = view.log.at(0)
  const n = latest?.n ?? 0
  const hit = latest?.tone === 'hit'

  useEffect(() => {
    // A buzz when it lands on you: drawn, skipped, caught.
    if (n > 0 && hit) haptic('long')
  }, [n, hit])

  return (
    <div role="status" aria-live="polite" className="flex min-h-10 items-center justify-center">
      {latest && (
        <p
          key={latest.n}
          className={cn(
            'max-w-full animate-pop truncate rounded-full border-2 border-ink px-4 pt-1 pb-0.5 font-display text-17 leading-snug shadow-hard',
            TONES[latest.tone],
          )}
        >
          {latest.text}
        </p>
      )}
    </div>
  )
}

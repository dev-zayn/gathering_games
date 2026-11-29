import { cn } from '@/lib/utils'
import type { EntryLine as Line } from '../hooks/use-entry'

/** What came of the way in: the room's code on the way, or why it was refused. */
export function EntryLine({ line }: { line: Line | null }) {
  if (!line) return null
  return (
    <p role="status" aria-live="polite" className={cn('text-center text-14 font-semibold', line.refused ? 'text-danger-ink' : 'text-success')}>
      {line.text}
    </p>
  )
}

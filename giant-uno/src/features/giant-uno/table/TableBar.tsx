import type { ReactNode } from 'react'
import type { UnoView } from '@shared/protocol'

/** The table's top edge: which hand this is (and the target), and the room's own keys at its end. */
export function TableBar({ view, aside }: { view: UnoView; aside?: ReactNode }) {
  const target = view.options.target
  return (
    <header className="flex min-h-12 items-center gap-2 pt-safe-2">
      <span className="rounded-full border-2 border-ink bg-ink/70 px-3 pt-0.5 font-display text-16 leading-snug text-chalk">{`اليد ${String(view.handNo)}`}</span>
      {target > 0 && <span className="text-13 font-semibold text-chalk-soft">{`نلعب لين ${String(target)}`}</span>}
      <span className="ms-auto flex items-center gap-2">{aside}</span>
    </header>
  )
}

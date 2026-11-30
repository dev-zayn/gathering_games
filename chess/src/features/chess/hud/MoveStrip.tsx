import { useEffect, useRef } from 'react'
import { ScrollText } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useShown } from '../board/shown-store'
import { sheets } from '../sheets/sheets-store'
import { SanText } from './SanText'

/**
 * The game so far on one line, the newest move at the end and in brass, kept in view.
 * Only what the board has shown: a move still sliding is not written yet. A tap opens the whole list.
 */
export function MoveStrip({ sans }: { sans: readonly string[] }) {
  const { ply } = useShown()
  const shown = sans.slice(0, ply)
  const end = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    end.current?.scrollIntoView({ block: 'nearest', inline: 'end', behavior: 'smooth' })
  }, [shown.length])
  return (
    <button
      type="button"
      aria-label="النقلات"
      onClick={() => {
        sheets.open({ kind: 'moves' })
      }}
      className="flex h-8 w-full items-center gap-2 rounded-control border border-hairline bg-velvet-deep/60 ps-2 pe-1 text-start"
    >
      <ScrollText className="size-4 shrink-0 text-gold" />
      <span dir="ltr" className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto whitespace-nowrap text-13 font-semibold">
        {shown.length === 0 && <span className="text-ink-faint">…</span>}
        {shown.map((san, i) => (
          <span key={`${String(i)}-${san}`} ref={i === shown.length - 1 ? end : undefined} className="flex items-center gap-1">
            {i % 2 === 0 && <span className="text-ink-faint">{`${String(i / 2 + 1)}.`}</span>}
            <SanText san={san} side={i % 2 === 0 ? 'w' : 'b'} className={cn('rounded px-1', i === shown.length - 1 ? 'bg-gold/25 text-gold-lit' : 'text-ink-soft')} />
          </span>
        ))}
      </span>
    </button>
  )
}

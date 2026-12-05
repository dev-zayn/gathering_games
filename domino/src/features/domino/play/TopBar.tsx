import { Menu, NotebookPen } from 'lucide-react'
import { TARGET_NAMES } from '@shared/domino'
import type { DominoView } from '@shared/protocol'
import type { Shown } from '@shared/shown'
import { Button } from '@/components/ui/button'
import { Tile } from '../art'
import { sheets } from '../sheets/sheets-store'

const ROUND = 'size-10 rounded-full border-2 border-lapis-lit wood-face text-gold-lit shadow-key'

/** The top edge: the menu, the round and the target, the boneyard, and the slate. */
export function TopBar({ view, shown }: { view: DominoView; shown: Shown }) {
  const target = view.options.rules.target
  return (
    <div className="flex min-h-10 items-center gap-2">
      <Button variant="outline" size="icon" aria-label="القائمة" className={ROUND} onClick={() => { sheets.open({ kind: 'more' }) }}>
        <Menu />
      </Button>
      <p className="flex min-w-0 flex-1 flex-col items-center leading-tight">
        <span className="font-decree text-15 text-ink">{target === 0 ? 'جولة واحدة' : `الجولة ${String(Math.max(1, shown.round))}`}</span>
        <span className="text-11 text-ink-faint">{target === 0 ? 'تُحسم في جولة' : `إلى ${TARGET_NAMES[target]}`}</span>
      </p>
      {view.options.rules.kind === 'draw' && (
        <span className="flex h-10 items-center gap-1 rounded-full border border-hairline-strong wood-face px-2.5" aria-label={`في الكومة ${String(shown.boneyard)}`}>
          <span dir="ltr" className="flex -space-x-2">
            <Tile a={0} b={0} vertical back className="h-6 w-3" />
            <Tile a={0} b={0} vertical back className="h-6 w-3" />
          </span>
          <span className="font-num text-14 font-bold text-ink tabular-nums">{shown.boneyard}</span>
        </span>
      )}
      <Button variant="outline" size="icon" aria-label="اللوح" className={ROUND} onClick={() => { sheets.open({ kind: 'slate' }) }}>
        <NotebookPen />
      </Button>
    </div>
  )
}

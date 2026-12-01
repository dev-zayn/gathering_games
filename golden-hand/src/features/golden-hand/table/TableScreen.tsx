import { useEffect } from 'react'
import type { RunView } from '@shared/protocol'
import { dealerText } from '@shared/run'
import { CardBack } from '../art/cards'
import { useShown } from '../fx/shown-store'
import { dealerNow } from '../lib/run'
import { sheets } from '../sheets/sheets-store'
import { CountPlate } from './CountPlate'
import { Hand } from './Hand'
import { Keys } from './Keys'
import { KitRow } from './KitRow'
import { selection } from './selection-store'
import { TableRow } from './TableRow'
import { TrialPlate } from './TrialPlate'

/**
 * A trial at the table: what it asks at the top, the charms, the count, the cards
 * being counted in the middle, the hand and its keys under the thumb.
 */
export function TableScreen({ run, busy }: { run: RunView; busy: boolean }) {
  const shown = useShown()
  const open = !busy && run.stage === 'trial' && shown.stage === 'trial'
  const dealer = dealerNow(run)
  useEffect(() => {
    selection.keep(shown.hand)
  }, [shown.hand])
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2">
      <TrialPlate run={run} />
      <KitRow run={run} />
      <CountPlate run={run} />
      <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-2 pt-4">
        {shown.table.length > 0 ? (
          <TableRow run={run} ids={shown.table} cards={shown.cards} />
        ) : (
          dealer && <p className="rounded-full border border-crimson/50 bg-crimson-soft/70 px-3 py-1 text-center text-13 font-semibold text-crimson-lit">{dealerText(dealer, run.silencedSuit)}</p>
        )}
        <button
          type="button"
          aria-label={`الرزمة: ${String(run.pile.length)} ورقة`}
          onClick={() => {
            sheets.open({ kind: 'deck' })
          }}
          className="absolute end-0 bottom-0 flex cursor-pointer flex-col items-center"
        >
          <CardBack className="w-10 drop-shadow-[0_3px_3px_rgb(0_0_0/0.5)]" />
          <span className="font-num text-13 font-bold text-ink-soft">{run.pile.length}</span>
        </button>
      </div>
      <Hand run={run} ids={shown.hand} cards={shown.cards} leaving={shown.leaving} open={open} />
      <Keys run={run} hand={shown.hand} cards={shown.cards} open={open} />
    </div>
  )
}

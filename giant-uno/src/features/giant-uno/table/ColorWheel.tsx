import { useState } from 'react'
import { COLOR_NAMES, COLORS } from '@shared/data/deck'
import type { UnoColor, UnoSeat } from '@shared/protocol'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'
import { SUIT_BG } from '../lib/cards'
import { TablePanel } from './TablePanel'

interface Props {
  title: string
  /** A warning under the title (a Draw Four played holding the colour). */
  note?: string | null
  /** «بدّل الورق»: who to swap hands with, picked before the colour. */
  targets?: UnoSeat[] | null
  onPick: (color: UnoColor, target?: string) => void
  onCancel?: () => void
}

/** Each quarter's outer corner, in the wheel's reading order (RTL: top right first). */
const CORNERS = ['rounded-ss-full', 'rounded-se-full', 'rounded-es-full', 'rounded-ee-full'] as const

/** A wild's colour on a wheel of four; for the swap rule, the player to swap with first. */
export function ColorWheel({ title, note, targets, onPick, onCancel }: Props) {
  const [target, setTarget] = useState('')
  const waiting = !!targets && !target
  return (
    <TablePanel title={title} onClose={onCancel}>
      {note && <p className="rounded-control border-2 border-suit-red bg-danger-soft px-3 py-2 text-14 font-semibold text-danger-ink">{note}</p>}
      {targets && (
        <ToggleGroup type="single" variant="tile" size="lg" value={target} onValueChange={setTarget} aria-label="وياه تبدّل" className="grid grid-cols-2 gap-2">
          {targets.map((s) => (
            <ToggleGroupItem key={s.id} value={s.id} className="min-w-0 font-display text-17">
              <span className="truncate">{`${s.name} · ${String(s.count)}`}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      )}
      <div className={cn('mx-auto grid size-64 grid-cols-2 gap-2 rounded-full border-2 border-ink bg-ink p-2 shadow-hard-lg', waiting && 'opacity-40')}>
        {COLORS.map((c, i) => (
          <button
            key={c}
            type="button"
            disabled={waiting}
            onClick={() => {
              onPick(c, target || undefined)
            }}
            className={cn(
              'grid place-items-center font-display text-24 text-paper ink-outline outline-none transition-transform focus-visible:ring-3 focus-visible:ring-gold active:scale-95',
              SUIT_BG[c],
              CORNERS[i],
            )}
          >
            {COLOR_NAMES[c]}
          </button>
        ))}
      </div>
      {waiting && <p className="text-center text-14 text-ink-soft">اختار وياه تبدّل أول</p>}
    </TablePanel>
  )
}

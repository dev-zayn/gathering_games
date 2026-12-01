import { useState } from 'react'
import { Check, RotateCw, Shuffle } from 'lucide-react'
import type { FleetView } from '@shared/protocol'
import { CELLS, type Known } from '@shared/fleet/types'
import { cellsOfLayout } from '@shared/fleet'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import * as sfx from '@/lib/sound'
import { cn } from '@/lib/utils'
import { Grid } from '../grid/Grid'
import { UnitLayer } from '../grid/UnitLayer'
import { placing, usePlacing } from './placement-store'
import { UnitTray } from './UnitTray'

const BLANK: Known[] = Array<Known>(CELLS).fill('unknown')

/**
 * Laying out the fleet, in secret: the five crafts already on the grid at random,
 * a tap picks one up (on the grid or in the tray), a tap on a cell sets it down there,
 * «تدوير» turns it. «جاهز» fixes the fleet for the battle; then the wait for the other.
 */
export function SetupScreen({ view, busy }: { view: FleetView; busy: boolean }) {
  const { layout, selected } = usePlacing()
  const [nudge, setNudge] = useState(0)
  const you = view.you
  const done = you !== null && view.sides[you].ready
  const shown = done && view.fleet ? view.fleet : layout
  const other = you === null ? null : view.sides[you === 0 ? 1 : 0]
  const at = cellsOfLayout(layout)
  const tap = (cell: number) => {
    const unit = at.get(cell)
    if (unit && unit !== selected) {
      placing.select(unit)
      sfx.click()
      return
    }
    if (!selected) return
    if (placing.moveTo(cell)) sfx.click()
    else setNudge((n) => n + 1)
  }
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <header className="text-center">
        <h2 className="font-decree text-28 leading-tight text-gold">{done ? 'أسطولك في مواقعه' : 'رتّب أسطولك'}</h2>
        <p className="text-13 text-ink-soft">
          {done
            ? other?.ready
              ? 'الطرفان جاهزان…'
              : 'بانتظار الخصم ليرتّب أسطوله…'
            : selected
              ? 'اضغط خانة لتضع القطعة فيها، أو «تدوير» لتديرها'
              : 'اختر قطعة من الشبكة أو من الأسفل لتحرّكها'}
        </p>
      </header>
      <div key={nudge} className={cn('mx-auto w-full max-w-sm', nudge > 0 && 'animate-shake')}>
        <Grid id="mine" label="شبكتك" marks={BLANK} onCell={done || busy ? undefined : tap}>
          <UnitLayer layout={shown} tone="friend" selected={done ? null : selected} />
        </Grid>
      </div>
      {!done && <UnitTray locked={busy} />}
      <span className="flex-1" />
      {!done && (
        <div className="grid grid-cols-[auto_auto_1fr] gap-2">
          <Button
            variant="outline"
            size="lg"
            disabled={!selected || busy}
            onClick={() => {
              if (placing.rotate()) sfx.click()
              else setNudge((n) => n + 1)
            }}
            className="h-13 border-2 border-lapis-lit wood-face text-15 font-semibold"
          >
            <RotateCw />
            تدوير
          </Button>
          <Button
            variant="outline"
            size="lg"
            disabled={busy}
            onClick={() => {
              placing.shuffle()
              sfx.click()
            }}
            className="h-13 border-2 border-lapis-lit wood-face text-15 font-semibold"
          >
            <Shuffle />
            عشوائي
          </Button>
          <Button
            size="lg"
            disabled={busy || !view.can.ready}
            onClick={() => {
              realtime.act({ type: 'ready', layout })
              placing.select(null)
            }}
            className="h-13 font-decree text-20 shadow-key"
          >
            <Check />
            جاهز
          </Button>
        </div>
      )}
    </div>
  )
}

import { Crosshair, RefreshCw } from 'lucide-react'
import type { FleetView, SideIx } from '@shared/protocol'
import { cellName } from '@shared/fleet'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import * as sfx from '@/lib/sound'
import { cn } from '@/lib/utils'
import { useShown } from '../fx/shown-store'
import { Grid } from '../grid/Grid'
import { UnitLayer } from '../grid/UnitLayer'
import { aimCells, aimReady, attackOf, otherSide, raidWay } from '../lib/fleet'
import { aimStore, useAim } from './aim-store'
import { SidePlate } from './SidePlate'
import { WeaponBar } from './WeaponBar'

/**
 * The battle: the enemy's waters at the top, where this side aims and fires (a tap
 * aims, a second tap on the same cell fires, or «أطلق»); the specials under it in the
 * advanced game; this side's own grid small at the bottom, its fleet and the marks the
 * enemy has left. The grids show what the theatre has played, never ahead of it.
 */
export function BattleScreen({ view, you, busy }: { view: FleetView; you: SideIx; busy: boolean }) {
  const shown = useShown()
  const aim = useAim()
  const foe = otherSide(you)
  const myTurn = shown.turn === you && view.turn === you
  const open = myTurn && view.can.attack && !busy && view.phase === 'battle'
  const attack = attackOf(aim.weapon, aim.at, aim.dir)
  const ready = open && aimReady(attack, shown.theirs)
  const fire = () => {
    if (!attack || !ready) return
    realtime.act({ type: 'attack', attack })
    aimStore.clear()
  }
  const tap = (cell: number) => {
    if (!open) return
    if (aim.at === cell) {
      fire()
      return
    }
    const dir = aim.weapon === 'raid' ? raidWay(cell, null) : null
    if (aim.weapon === 'raid' && !dir) return
    aimStore.at(cell, dir)
    sfx.click()
  }
  const advanced = view.options.mode === 'advanced'
  const corner = aim.weapon === 'raid' && aim.at !== null && raidWay(aim.at, 'h') !== raidWay(aim.at, 'v')
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2">
      <SidePlate side={view.sides[foe]} live={shown.turn === foe} mine={false} />
      <div className="mx-auto w-full" style={{ maxWidth: advanced ? 'min(100%, calc(100dvh - 21rem))' : 'min(100%, calc(100dvh - 17.5rem))' }}>
        <div className={cn('rounded-card p-1 transition-shadow', myTurn && 'shadow-[0_0_0_2px_var(--color-turquoise),0_0_18px_rgb(54_214_143/0.35)]')}>
          <Grid
            id="theirs"
            label="مياه العدو"
            marks={shown.theirs.cells}
            found={shown.theirs.found.flat()}
            aim={aimCells(attack)}
            aimAt={aim.at}
            onCell={open ? tap : undefined}
          >
            {view.reveal && <UnitLayer layout={view.reveal} tone="foe" sunk={view.sides[foe].sunk} />}
          </Grid>
        </div>
      </div>
      {advanced && <WeaponBar view={view} you={you} open={open} />}
      <div className="flex items-stretch gap-2">
        <div className="w-[34%] max-w-36 shrink-0">
          <Grid id="mine" label="شبكتك" small marks={shown.mine}>
            {view.fleet && <UnitLayer layout={view.fleet} tone="friend" sunk={view.sides[you].sunk} />}
          </Grid>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <SidePlate side={view.sides[you]} live={myTurn} mine />
          <p className="text-center text-12 font-semibold text-ink-soft">
            {view.phase !== 'battle' ? '' : myTurn ? (advanced ? `دورك: ${String(view.left)} من 3 ضربات` : 'دورك: اختر هدفًا') : 'دور الخصم…'}
          </p>
          <div className="mt-auto flex gap-2">
            {corner && (
              <Button variant="outline" size="icon" aria-label="غيّر اتجاه الغارة" className="size-12 border-2 border-lapis-lit wood-face" onClick={() => { aimStore.turn() }}>
                <RefreshCw />
              </Button>
            )}
            <Button size="lg" disabled={!ready} onClick={fire} className="h-12 flex-1 font-decree text-20 shadow-key">
              <Crosshair />
              {aim.at !== null && ready ? `أطلق · ${cellName(aim.at)}` : 'أطلق'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

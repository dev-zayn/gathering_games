import { Footprints, Swords } from 'lucide-react'
import type { RunView } from '@shared/protocol'
import type { TrialIndex } from '@shared/run/types'
import { ITEMS, DEALERS, TRIAL_NAMES, TRIAL_REWARDS, floorName, dealerText, targetOf } from '@shared/run'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { DealerArt } from '../art/dealers'
import { Entrance, Sunburst } from '../art/props'
import { num, plus } from '../lib/format'
import { dealerOfFloor } from '../lib/run'
import { KitRow } from '../table/KitRow'

const TRIALS: readonly TrialIndex[] = [0, 1, 2]

/**
 * Before a table: the floor ahead, its three tables in a row (two ordinary ones and
 * the dealer's), the one now lit, and the way on: sit down, or slip past for its gift.
 */
export function MapScreen({ run, busy }: { run: RunView; busy: boolean }) {
  const dealer = dealerOfFloor(run)
  const gift = run.gift
  const giftName = gift ? (gift.kind === 'money' ? `${String(gift.amount)} فيش` : ITEMS[gift.id].name) : ''
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <KitRow run={run} />
      <div className="relative -mx-3 flex flex-col items-center">
        <Entrance className="h-auto w-full max-w-md short:max-h-36" />
        <h2 className="absolute bottom-2 font-decree text-32 leading-none text-gold-lit [-webkit-text-stroke:0.1em_#0b0b0d] [paint-order:stroke_fill]">{floorName(run.floor)}</h2>
      </div>
      <ol className="grid grid-cols-3 gap-2">
        {TRIALS.map((t) => {
          const now = t === run.trial
          const past = t < run.trial
          return (
            <li
              key={t}
              className={cn(
                'flex flex-col items-center gap-0.5 rounded-card border-2 p-2 text-center shadow-slab',
                now ? 'border-gold wood-face' : 'border-hairline bg-lapis-deep/60',
                past && 'opacity-45',
              )}
            >
              {t === 2 && dealer ? <DealerArt id={dealer} className="size-12" /> : <Sunburst className="size-12" />}
              <span className="truncate font-decree text-14 text-ink">{t === 2 && dealer ? DEALERS[dealer].name : TRIAL_NAMES[t === 2 ? 1 : t]}</span>
              <span className="font-num text-16 font-bold text-gold-lit">{num(targetOf(run.floor, t, dealer))}</span>
              <span className="text-10 font-semibold text-silver">{`${plus(TRIAL_REWARDS[t])} فيش`}</span>
            </li>
          )
        })}
      </ol>
      {dealer && (
        <p className="flex items-center gap-2 rounded-card border border-crimson/50 bg-crimson-soft/70 px-3 py-2 text-14 font-semibold text-crimson-lit">
          <DealerArt id={dealer} className="size-9 shrink-0" />
          <span>{`${run.trial === 2 ? 'قاعدته' : `موزّع هذا الطابق ${DEALERS[dealer].name}، قاعدته`}: ${dealerText(dealer, null)}`}</span>
        </p>
      )}
      <span className="flex-1" />
      <div className="flex flex-col gap-2">
        {gift && run.trial < 2 && (
          <Button
            variant="outline"
            size="lg"
            disabled={busy}
            onClick={() => {
              realtime.act({ type: 'skip' })
            }}
            className="h-12 rounded-sheet border-2 border-turquoise-deep bg-turquoise-soft/70 text-15 font-semibold text-turquoise-lit"
          >
            <Footprints />
            {`تجاوز الطاولة وخذ ${giftName}`}
          </Button>
        )}
        <Button
          size="xl"
          disabled={busy}
          onClick={() => {
            realtime.act({ type: 'fight' })
          }}
          className="h-14 rounded-sheet border-3 border-paper-ink font-decree text-24 shadow-key active:translate-y-0.5 active:shadow-key-pressed"
        >
          <Swords />
          {run.trial === 2 ? 'واجه الموزّع' : 'اجلس إلى الطاولة'}
        </Button>
      </div>
    </div>
  )
}

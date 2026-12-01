import { ArrowLeft, RefreshCw } from 'lucide-react'
import type { RunView } from '@shared/protocol'
import { floorName } from '@shared/run'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { Chip } from '../art/props'
import { KitRow } from '../table/KitRow'
import { Stall } from './Stall'

const REROLL_BASE = 4

/**
 * The shop between trials: two stalls, a reroll that costs more each time, the
 * player's own charms and items (a tap sells or uses them), and the road on.
 */
export function ShopScreen({ run, busy }: { run: RunView; busy: boolean }) {
  const shop = run.shop
  const reroll = REROLL_BASE + (shop?.rerolls ?? 0)
  const next = run.trial === 2 ? floorName(run.floor + 1) : floorName(run.floor)
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <header className="text-center">
        <h2 className="font-decree text-32 leading-tight text-gold-lit">متجر النادي</h2>
        <p className="text-13 text-ink-soft">أوسمة تغيّر الحساب، تذاكر ترفع مستوى الأيدي، وخدع تغيّر الأوراق</p>
      </header>
      <ul className="grid grid-cols-2 gap-2">
        {(shop?.goods ?? []).map((g, i) => (
          <Stall
            key={`${String(i)}-${g ? `${g.kind}:${g.id}` : 'sold'}`}
            good={g}
            stall={i}
            money={run.money}
            busy={busy}
            full={!!g && (g.kind === 'charm' ? run.charms.length >= 5 : run.items.length >= 2)}
          />
        ))}
      </ul>
      <Button
        variant="outline"
        size="lg"
        disabled={busy || run.money < reroll}
        onClick={() => {
          realtime.act({ type: 'reroll' })
        }}
        className="h-12 self-center rounded-full border-2 border-gold-deep wood-face px-5 text-15 font-semibold text-gold-lit shadow-key"
      >
        <RefreshCw />
        بضاعة جديدة
        <Chip className="size-5" />
        {String(reroll)}
      </Button>
      <section aria-label="ما معك" className="flex flex-col gap-1">
        <h3 className="px-1 text-12 font-semibold text-ink-faint">ما معك: اضغط على وسام أو غرض لتبيعه أو تستخدمه</h3>
        <KitRow run={run} />
      </section>
      <span className="flex-1" />
      <Button
        size="xl"
        disabled={busy}
        onClick={() => {
          realtime.act({ type: 'leave' })
        }}
        className="h-14 rounded-sheet border-3 border-paper-ink font-decree text-22 shadow-key active:translate-y-0.5 active:shadow-key-pressed"
      >
        {`تابع إلى ${next}`}
        <ArrowLeft />
      </Button>
    </div>
  )
}

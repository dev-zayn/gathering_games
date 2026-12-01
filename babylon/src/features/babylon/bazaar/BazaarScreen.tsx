import { ArrowLeft, RefreshCw } from 'lucide-react'
import type { RunView } from '@shared/protocol'
import { gateName } from '@shared/run'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { Coin } from '../art/props'
import { KitRow } from '../table/KitRow'
import { Stall } from './Stall'

const REROLL_BASE = 4

/**
 * The bazaar between trials: two stalls, a reroll that costs more each time, the
 * player's own seals and items (a tap sells or uses them), and the road on.
 */
export function BazaarScreen({ run, busy }: { run: RunView; busy: boolean }) {
  const bazaar = run.bazaar
  const reroll = REROLL_BASE + (bazaar?.rerolls ?? 0)
  const next = run.trial === 2 ? gateName(run.gate + 1) : gateName(run.gate)
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <header className="text-center">
        <h2 className="font-decree text-32 leading-tight text-gold-lit">سوگ بابل</h2>
        <p className="text-13 text-ink-soft">أختام تغيّر الحساب، ألواح نجوم ترفع الأيادي، وفال يغيّر الورق</p>
      </header>
      <ul className="grid grid-cols-2 gap-2">
        {(bazaar?.goods ?? []).map((g, i) => (
          <Stall
            key={`${String(i)}-${g ? `${g.kind}:${g.id}` : 'sold'}`}
            good={g}
            stall={i}
            silver={run.silver}
            busy={busy}
            full={!!g && (g.kind === 'seal' ? run.seals.length >= 5 : run.items.length >= 2)}
          />
        ))}
      </ul>
      <Button
        variant="outline"
        size="lg"
        disabled={busy || run.silver < reroll}
        onClick={() => {
          realtime.act({ type: 'reroll' })
        }}
        className="h-12 self-center rounded-full border-2 border-gold-deep wood-face px-5 text-15 font-semibold text-gold-lit shadow-key"
      >
        <RefreshCw />
        قلّب البضاعة
        <Coin className="size-5" />
        {String(reroll)}
      </Button>
      <section aria-label="عدتك" className="flex flex-col gap-1">
        <h3 className="px-1 text-12 font-semibold text-ink-faint">عدتك: اضغط على ختم أو غرض حتى تبيعه أو تستعمله</h3>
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
        {`كمّل لـ${next}`}
        <ArrowLeft />
      </Button>
    </div>
  )
}

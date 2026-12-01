import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { RunView } from '@shared/protocol'
import { CHARMS, charmSellPrice, charmText } from '@shared/run'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { CharmArt } from '../art/charms'
import { Chip } from '../art/props'
import { bidi } from '../lib/format'
import { sheets } from './sheets-store'
import { SlabSheet } from './SlabSheet'

const RARITY = { common: 'وسام عادي', uncommon: 'وسام نادر', rare: 'وسام نفيس' } as const

/** A charm up close: what it does now, and keys to move it along the string or sell it. */
export function CharmSheet({ run, uid, busy }: { run: RunView; uid: number; busy: boolean }) {
  const i = run.charms.findIndex((s) => s.uid === uid)
  const charm = run.charms[i]
  if (!charm) return null
  const info = CHARMS[charm.id]
  const move = (to: number) => {
    const order = run.charms.map((s) => s.uid)
    const [took] = order.splice(i, 1)
    if (took === undefined) return
    order.splice(to, 0, took)
    realtime.act({ type: 'arrange', charms: order })
  }
  return (
    <SlabSheet
      title={info.name}
      onClose={sheets.close}
      footer={
        <div className="flex gap-2">
          <Button variant="outline" size="lg" aria-label="قدّمه" disabled={busy || i === 0} onClick={() => { move(i - 1) }}>
            <ChevronRight />
          </Button>
          <Button variant="outline" size="lg" aria-label="أخّره" disabled={busy || i === run.charms.length - 1} onClick={() => { move(i + 1) }}>
            <ChevronLeft />
          </Button>
          <Button
            size="lg"
            variant="crimson"
            disabled={busy}
            className="flex-1 font-decree text-18"
            onClick={() => {
              realtime.act({ type: 'sell', uid })
              sheets.close()
            }}
          >
            {`بِعه بـ ${String(charmSellPrice(charm.id))}`}
            <Chip className="size-5" />
          </Button>
        </div>
      }
    >
      <div className="flex flex-col items-center gap-2 p-4 text-center">
        <CharmArt id={charm.id} className="size-28" />
        <p className="text-12 font-bold text-paper-soft">{`${RARITY[info.rarity]} · مكانه ${String(i + 1)} من ${String(run.charms.length)}`}</p>
        <p className="font-deed text-20 leading-snug">{bidi(charmText(charm))}</p>
        <p className="text-12 text-paper-soft">تعمل الأوسمة بالترتيب، من اليمين إلى اليسار.</p>
      </div>
    </SlabSheet>
  )
}

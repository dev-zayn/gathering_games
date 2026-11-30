import { Check, Handshake, Trophy, X } from 'lucide-react'
import type { ChessView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { nameOn } from '../lib/players'

/** A draw on the table, or an opponent gone: a strip over this phone's plate, with its answer. */
export function OfferBanner({ view, busy }: { view: ChessView; busy: boolean }) {
  if (busy || view.phase !== 'play') return null
  const foe = view.you === 'w' ? 'b' : 'w'
  if (view.can.answer) {
    return (
      <div className="flex animate-lay-down items-center gap-2 rounded-card border-2 border-gold-deep paper-face px-3 py-1.5 shadow-court">
        <Handshake className="size-5 shrink-0 text-paper-soft" />
        <p className="min-w-0 flex-1 truncate font-decree text-16 text-paper-ink">{`${nameOn(view, foe)} يعرض تعادل`}</p>
        <Button size="sm" variant="outline" aria-label="رفض" className="border-paper-soft/40 bg-paper-deep text-paper-ink" onClick={() => { realtime.act({ type: 'decline' }) }}>
          <X />
        </Button>
        <Button size="sm" onClick={() => { realtime.act({ type: 'accept' }) }}>
          <Check />
          قبول
        </Button>
      </div>
    )
  }
  if (view.offer && view.offer === view.you) {
    return <p className="animate-lay-down rounded-card border border-hairline bg-velvet-deep/95 px-3 py-2 text-center text-13 font-semibold text-ink-soft shadow-court">عرضت تعادل… ننتظر جوابه</p>
  }
  if (view.can.claim) {
    return (
      <div className="flex animate-lay-down items-center gap-2 rounded-card border-2 border-gold-deep wood-face px-3 py-1.5 shadow-court">
        <p className="min-w-0 flex-1 text-13 font-semibold text-ink">{`${nameOn(view, foe)} طلع من دقيقة`}</p>
        <Button size="sm" onClick={() => { realtime.act({ type: 'claim' }) }}>
          <Trophy />
          اطلب الفوز
        </Button>
      </div>
    )
  }
  return null
}

import { Scale, Send } from 'lucide-react'
import type { MonopolyView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { ownedBy } from '../lib/holdings'
import { playerOf, selfFirst } from '../lib/players'
import { balanceHint, freeCash, sideEmpty } from '../lib/trade'
import { PlayerSegments } from './PlayerSegments'
import { sheets, type TradeDraft } from './sheets-store'
import { SlabSheet } from './SlabSheet'
import { TradeColumn } from './TradeColumn'
import { useTradeDraft } from './use-trade-draft'

/** A deal written on an open folder: pick a partner by their token, what I give on one leaf, what I get on the other. */
export function TradeComposer({ view, me, draft }: { view: MonopolyView; me: string; draft?: TradeDraft }) {
  const others = selfFirst(view.players, me).filter((p) => p.id !== me && !p.out)
  const { to, give, get, pickPartner, setGive, setGet } = useTradeDraft(draft, others[0]?.id ?? '')
  const self = playerOf(view, me)
  const partner = playerOf(view, to)
  const tradable = (who: string) => ownedBy(view.tiles, who).filter((t) => view.can.tradable.includes(t.tile))
  const hint = balanceHint(give, get, view.tiles)
  const empty = sideEmpty(give) && sideEmpty(get)
  const pending = view.trades.some((t) => t.from === me)
  const send = () => {
    if (draft?.answers !== undefined) realtime.act({ type: 'reject', id: draft.answers })
    realtime.act({ type: 'offer', to, give, get })
    sheets.close()
  }
  if (others.length === 0 || !self || !partner) {
    return (
      <SlabSheet title="تبادل" onClose={sheets.close}>
        <p className="p-8 text-center font-deed text-18 text-paper-soft">ماكو واحد تتبادل وياه.</p>
      </SlabSheet>
    )
  }
  return (
    <SlabSheet
      title={`صفقة ويّا ${partner.name}`}
      onClose={sheets.close}
      tall
      head={others.length > 1 ? <PlayerSegments players={others} value={to} onChange={pickPartner} /> : undefined}
      footer={
        <div className="flex items-center gap-2">
          <p className={cn('flex min-w-0 flex-1 items-center gap-1.5 text-12 leading-tight font-semibold', hint.lean === 'mine' ? 'text-jade' : hint.lean === 'theirs' ? 'text-crimson-lit' : 'text-ink-soft')}>
            <Scale aria-hidden className="size-4 shrink-0" />
            {empty ? 'حط شي بالصفقة' : pending ? 'عندك عرض ينتظر' : hint.line}
          </p>
          <Button size="lg" disabled={empty || pending || !view.can.offer} className="px-4 font-decree text-18" onClick={send}>
            <Send />
            ابعث
          </Button>
        </div>
      }
    >
      <div className="flex min-h-full items-stretch divide-x divide-x-reverse divide-paper-soft/40">
        <TradeColumn title="أنطي" player={self} maxCash={freeCash(view, me)} deeds={tradable(me)} side={give} onChange={setGive} />
        <TradeColumn title="آخذ" player={partner} maxCash={freeCash(view, to)} deeds={tradable(to)} side={get} onChange={setGet} />
      </div>
    </SlabSheet>
  )
}

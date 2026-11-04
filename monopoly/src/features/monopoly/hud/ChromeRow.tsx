import { EllipsisVertical, Folder, Handshake, ScrollText } from 'lucide-react'
import type { MonopolyView } from '@shared/protocol'
import { ownedBy } from '../lib/holdings'
import { sheets } from '../sheets/sheets-store'
import { ChromeKey } from './ChromeKey'

/** The small keys that are always there: my deeds, a trade, the log, and the rest. */
export function ChromeRow({ view, me }: { view: MonopolyView; me: string }) {
  const owned = ownedBy(view.tiles, me).length
  const incoming = view.trades.some((t) => t.to === me)
  return (
    <nav aria-label="مفاتيح اللعبة" className="flex gap-1.5">
      <ChromeKey
        icon={Folder}
        label="أملاكي"
        badge={owned}
        dot={view.can.build.length > 0}
        onClick={() => {
          sheets.open({ kind: 'portfolio' })
        }}
      />
      <ChromeKey
        icon={Handshake}
        label="تبادل"
        dot={incoming}
        onClick={() => {
          sheets.open({ kind: 'trade' })
        }}
      />
      <ChromeKey
        icon={ScrollText}
        label="السجل"
        onClick={() => {
          sheets.open({ kind: 'log' })
        }}
      />
      <ChromeKey
        icon={EllipsisVertical}
        label="أكثر"
        onClick={() => {
          sheets.open({ kind: 'more' })
        }}
      />
    </nav>
  )
}

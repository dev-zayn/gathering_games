import type { MonopolyView } from '@shared/protocol'
import { useSheet } from '../sheets/sheets-store'
import { TradeContract } from './TradeContract'
import { TradePending } from './TradePending'

interface Props {
  view: MonopolyView
  me: string
  now: number
}

/** Offers: one coming to this phone rises as a contract (it steps aside while its answer is being written); this phone's own waits as a small paper. */
export function TradeInbox({ view, me, now }: Props) {
  const sheet = useSheet()
  if (view.phase !== 'play') return null
  const incoming = view.trades.filter((t) => t.to === me)
  const outgoing = view.trades.find((t) => t.from === me)
  const first = incoming[0]
  return (
    <>
      {outgoing && <TradePending view={view} trade={outgoing} now={now} />}
      {first && sheet?.kind !== 'trade' && <TradeContract key={first.id} view={view} trade={first} now={now} more={incoming.length - 1} />}
    </>
  )
}

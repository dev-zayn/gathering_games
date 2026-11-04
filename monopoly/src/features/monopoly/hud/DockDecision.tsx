import type { MonopolyView } from '@shared/protocol'
import { playerOf } from '../lib/players'
import { DebtPanel } from './DebtPanel'
import { EndKey } from './EndKey'
import { JailKeys } from './JailKeys'
import { OfferCard } from './OfferCard'
import { RollDeck } from './RollDeck'

/** What this phone decides now, floating over the board just above the dock. */
export function DockDecision({ view, me, now }: { view: MonopolyView; me: string; now: number }) {
  const { can } = view
  const self = playerOf(view, me)
  const debt = view.debts.find((d) => d.who === me)
  const offer = view.offer !== null && (can.buy || can.decline) ? view.offer : null
  const jailed = self?.jail != null && can.roll

  return (
    <div className="pointer-events-auto flex w-full flex-col items-center empty:hidden">
      {debt ? (
        <DebtPanel view={view} me={me} debt={debt} now={now} />
      ) : offer !== null ? (
        <OfferCard view={view} tile={offer} now={now} />
      ) : jailed ? (
        <JailKeys view={view} player={self} now={now} />
      ) : can.roll ? (
        <RollDeck view={view} now={now} />
      ) : can.end ? (
        <EndKey />
      ) : null}
    </div>
  )
}

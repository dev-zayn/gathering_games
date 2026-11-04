import type { TradeSide } from '@shared/protocol'
import { Keychain } from '@/features/monopoly/art/props'
import { DeedChip } from '../sheets/DeedChip'
import { Amount } from './Amount'

/** One side of a contract, in writing: the deeds as chips, the cash, the jail cards. */
export function TradeList({ title, side }: { title: string; side: TradeSide }) {
  const nothing = side.cash === 0 && side.tiles.length === 0 && side.cards === 0
  return (
    <section aria-label={title} className="flex min-w-0 flex-1 flex-col gap-1.5 p-2">
      <h3 className="text-center font-deed text-15 font-bold">{title}</h3>
      {side.cash > 0 && <Amount value={side.cash} className="self-center text-24" coinClass="size-6" />}
      {side.cards > 0 && (
        <p className="flex items-center justify-center gap-1 text-13 font-semibold">
          <Keychain className="size-5" />
          {`واسطة × ${String(side.cards)}`}
        </p>
      )}
      {side.tiles.map((t) => (
        <DeedChip key={t} tile={t} />
      ))}
      {nothing && <p className="py-3 text-center font-deed text-15 text-paper-soft">ولا شي</p>}
    </section>
  )
}

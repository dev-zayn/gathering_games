import { Minus, Plus } from 'lucide-react'
import type { OwnedTile, PlayerView, TradeSide } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { Keychain } from '@/features/monopoly/art/props'
import { TokenRing } from '../hud/TokenRing'
import { CashStepper } from './CashStepper'
import { DeedChip } from './DeedChip'

interface Props {
  title: string
  player: PlayerView
  /** The most cash this side may hand over. */
  maxCash: number
  /** Deeds that could change hands from this side. */
  deeds: readonly OwnedTile[]
  side: TradeSide
  onChange: (next: TradeSide) => void
}

/** One leaf of the open folder: a side of the deal, with the deeds to tick, the cash and the jail cards. */
export function TradeColumn({ title, player, maxCash, deeds, side, onChange }: Props) {
  const toggle = (tile: number) => {
    onChange({ ...side, tiles: side.tiles.includes(tile) ? side.tiles.filter((t) => t !== tile) : [...side.tiles, tile] })
  }
  return (
    <section aria-label={title} className="flex min-w-0 flex-1 flex-col gap-2 p-2">
      <h3 className="flex items-center gap-1.5 font-decree text-16 leading-tight">
        <TokenRing token={player.token} className="size-7 border-2 shadow-none" />
        {title}
      </h3>
      <CashStepper
        label="فلوس"
        value={side.cash}
        max={maxCash}
        onChange={(cash) => {
          onChange({ ...side, cash })
        }}
      />
      {player.jailCards > 0 && (
        <div className="flex items-center justify-between gap-1 rounded-control bg-paper-deep/60 p-1">
          <Button variant="outline" size="icon" aria-label="واسطة أقل" className="size-8 rounded-full" disabled={side.cards <= 0} onClick={() => { onChange({ ...side, cards: side.cards - 1 }) }}>
            <Minus />
          </Button>
          <span className="flex items-center gap-0.5 font-decree text-16 leading-none">
            <Keychain className="size-5" />
            <bdi>{side.cards}</bdi>
          </span>
          <Button variant="outline" size="icon" aria-label="واسطة أكثر" className="size-8 rounded-full" disabled={side.cards >= player.jailCards} onClick={() => { onChange({ ...side, cards: side.cards + 1 }) }}>
            <Plus />
          </Button>
        </div>
      )}
      <div className="flex flex-col gap-1.5">
        {deeds.map((d) => (
          <DeedChip
            key={d.tile}
            tile={d.tile}
            mortgaged={d.mortgaged}
            picked={side.tiles.includes(d.tile)}
            onClick={() => {
              toggle(d.tile)
            }}
          />
        ))}
        {deeds.length === 0 && <p className="py-2 text-center text-12 leading-snug text-paper-soft">ماكو طابو يتبادل</p>}
      </div>
    </section>
  )
}

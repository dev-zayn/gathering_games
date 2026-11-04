import { Bot, WifiOff } from 'lucide-react'
import type { PlayerView } from '@shared/protocol'
import { Bars, Keychain } from '@/features/monopoly/art/props'
import { cn } from '@/lib/utils'
import { useShown } from '../stage/shown-store'
import { CashTicker } from './CashTicker'
import { TokenRing } from './TokenRing'
import { TurnRing } from './TurnRing'

interface Props {
  player: PlayerView
  current: boolean
  until: number
  now: number
  wide: boolean
  onTap: () => void
}

/** A player on the rail: their token, name and purse; the bars, the key and the marks of their state, drawn from what the phone is showing. */
export function PlayerChip({ player, current, until, now, wide, onTap }: Props) {
  const shown = useShown()
  const cash = shown.cash[player.id] ?? player.cash
  const jailed = shown.jail[player.id] ?? player.jail !== null
  const out = shown.out[player.id] ?? player.out
  const keys = shown.jailCards[player.id] ?? player.jailCards
  const token = shown.tokens[player.id] ?? player.token
  return (
    <button
      type="button"
      aria-label={`${player.name}: ${String(cash)}`}
      aria-current={current ? 'true' : undefined}
      onClick={onTap}
      className={cn(
        'relative flex h-full shrink-0 snap-center flex-col items-center rounded-control border border-transparent px-1 pt-1 transition duration-300 ease-out-back outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        wide ? 'w-18' : 'max-w-28 min-w-0 flex-1',
        current ? 'border-gold/70 bg-velvet-raised shadow-court' : 'translate-y-0.5',
      )}
    >
      <span className="relative">
        <TokenRing token={token} dim={out} className="size-9.5" />
        {current && !out && <TurnRing until={until} now={now} />}
        {jailed && !out && <Bars className="absolute inset-0 size-full rounded-full" />}
        {keys > 0 && !out && (
          <span className="absolute -end-1.5 -top-1 grid size-5 place-items-center rounded-full border border-gold-deep bg-paper-lit shadow-key">
            <Keychain className="size-4" />
          </span>
        )}
        {player.bot && !out && (
          <span aria-label="الحاسبة" className="absolute -start-1 -bottom-0.5 grid size-4 place-items-center rounded-full bg-velvet-deep text-ink-soft">
            <Bot className="size-3" />
          </span>
        )}
        {!player.connected && !player.bot && !out && (
          <span aria-label="ما متصل" className="absolute -start-1 -bottom-0.5 grid size-4 place-items-center rounded-full bg-crimson-deep text-paper-lit">
            <WifiOff className="size-2.5" />
          </span>
        )}
      </span>
      <span className={cn('w-full shrink-0 truncate text-center text-10 leading-tight font-semibold', player.you ? 'text-gold-lit' : 'text-ink-soft')}>{player.you ? 'إنت' : player.name}</span>
      {out ? <span className="font-decree text-13 leading-tight text-crimson-lit">مفلس</span> : <CashTicker who={player.id} cash={cash} className="text-14" />}
    </button>
  )
}

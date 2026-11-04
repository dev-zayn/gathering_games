import { m, useReducedMotion } from 'framer-motion'
import type { Dice, PlayerView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { DiceFace } from './DiceFace'
import { TokenRing } from './TokenRing'

interface Props {
  player: PlayerView
  dice: Dice | null
  /** The dice are in the air: the theatre hasn't shown them yet. */
  rolling: boolean
  top: boolean
  /** Sharing the row with another column: smaller dice, more name. */
  dense: boolean
}

/** One player's throw for who goes first: their chip, their dice, the sum; the highest in gold. */
export function OrderRow({ player, dice, rolling, top, dense }: Props) {
  const still = useReducedMotion()
  const shown = rolling ? null : dice
  return (
    <li
      className={cn(
        'flex min-w-0 items-center gap-1.5 rounded-control border px-1.5 py-1 transition duration-300',
        top && shown ? 'border-gold-deep gold-face text-gold-ink shadow-key' : 'border-hairline bg-velvet-raised text-ink',
      )}
    >
      <TokenRing token={player.token} className={cn('border-2', dense ? 'size-7' : 'size-8')} />
      <span className={cn('min-w-0 flex-1 truncate font-semibold', dense ? 'text-12' : 'text-13')}>{player.you ? 'إنت' : player.name}</span>
      <m.span
        dir="ltr"
        key={shown ? `${String(shown[0])}-${String(shown[1])}` : 'none'}
        initial={shown && !still ? { scale: 1.7, rotate: -12, opacity: 0 } : false}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 480, damping: 18 }}
        className="flex items-center gap-0.5"
      >
        <DiceFace value={shown?.[0] ?? null} className={dense ? 'size-5 rounded-sm border p-px' : 'size-6 p-0.5'} />
        <DiceFace value={shown?.[1] ?? null} className={dense ? 'size-5 rounded-sm border p-px' : 'size-6 p-0.5'} />
      </m.span>
      <span dir="ltr" className={cn('text-center font-decree leading-none', dense ? 'w-4 text-14' : 'w-6 text-18')}>
        {shown ? shown[0] + shown[1] : ''}
      </span>
    </li>
  )
}

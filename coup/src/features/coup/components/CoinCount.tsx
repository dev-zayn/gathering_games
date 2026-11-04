import { Coin } from '@/components/art/Coin'
import { coinsWords } from '@shared/data/names'
import { cn } from '@/lib/utils'

interface Props {
  coins: number
  /** Where the table's coins fly to and from (`purse:<id>`). */
  'data-fx'?: string
  size?: 'sm' | 'lg'
  className?: string
}

/** A purse: a coin and the count beside it, the count bumping each time it changes. */
export function CoinCount({ coins, size = 'sm', className, 'data-fx': fx }: Props) {
  const lg = size === 'lg'
  return (
    <span data-fx={fx} aria-label={coinsWords(coins)} className={cn('inline-flex items-center gap-1', className)}>
      <Coin className={lg ? 'size-6' : 'size-4.5'} />
      <span key={coins} aria-hidden className={cn('inline-block animate-bump font-bold text-gold-lit tabular-nums', lg ? 'text-22 leading-none' : 'text-15 leading-none')}>
        {coins}
      </span>
    </span>
  )
}

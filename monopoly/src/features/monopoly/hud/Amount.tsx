import { Coin } from '@/features/monopoly/art/props'
import { cn } from '@/lib/utils'

interface Props {
  value: number
  className?: string
  coinClass?: string
}

/** A sum of dinars inside a line: the coin and a plain number in Lalezar, never reversed by the Arabic round it. */
export function Amount({ value, className, coinClass }: Props) {
  return (
    <bdi dir="ltr" className={cn('inline-flex items-center gap-1 align-middle font-decree leading-none', className)}>
      <Coin className={cn('h-lh aspect-square shrink-0', coinClass)} />
      {value}
    </bdi>
  )
}

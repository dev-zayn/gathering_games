import { Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Coin } from '@/features/monopoly/art/props'

const QUICK = [10, 50, 100] as const

interface Props {
  value: number
  max: number
  label: string
  onChange: (next: number) => void
}

/** Cash in an offer: − and + by ten, and quick amounts to add; never over what they hold. */
export function CashStepper({ value, max, label, onChange }: Props) {
  const set = (n: number) => {
    onChange(Math.max(0, Math.min(max, n)))
  }
  return (
    <div role="group" aria-label={label} className="flex flex-col gap-1">
      <div className="flex items-center justify-between gap-1">
        <Button variant="outline" size="icon" aria-label="نقّص" className="size-9 rounded-full shadow-key" disabled={value <= 0} onClick={() => { set(value - 10) }}>
          <Minus />
        </Button>
        <span dir="ltr" className="flex min-w-0 items-center gap-1 font-decree text-20 leading-none">
          <Coin className="size-5" />
          {value}
        </span>
        <Button variant="outline" size="icon" aria-label="زيّد" className="size-9 rounded-full shadow-key" disabled={value >= max} onClick={() => { set(value + 10) }}>
          <Plus />
        </Button>
      </div>
      <div dir="ltr" className="grid grid-cols-3 gap-1">
        {QUICK.map((q) => (
          <Button key={q} variant="outline" size="sm" className="h-8 min-w-0 px-0 font-decree text-14 font-normal shadow-key" disabled={value >= max} onClick={() => { set(value + q) }}>
            {`+${String(q)}`}
          </Button>
        ))}
      </div>
    </div>
  )
}

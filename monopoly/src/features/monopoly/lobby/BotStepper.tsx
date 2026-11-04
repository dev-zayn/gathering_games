import { Bot, Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BOT_NAMES } from '../data/bots'

interface Props {
  value: number
  min: number
  max: number
  onChange: (next: number) => void
}

/** The computer players: a stepper and the names of who sits down. */
export function BotStepper({ value, min, max, onChange }: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-1.5 font-decree text-16 leading-tight text-ink">
          <Bot aria-hidden className="size-5 text-gold-lit" />
          الحاسبة
        </h3>
        <div dir="ltr" className="flex items-center gap-1">
          <Button size="icon" aria-label="لاعب حاسبة أقل" className="rounded-full" disabled={value <= min} onClick={() => { onChange(value - 1) }}>
            <Minus />
          </Button>
          <span className="w-9 text-center font-decree text-28 leading-none text-gold-lit">{value}</span>
          <Button size="icon" aria-label="لاعب حاسبة أكثر" className="rounded-full" disabled={value >= max} onClick={() => { onChange(value + 1) }}>
            <Plus />
          </Button>
        </div>
      </div>
      <p className="min-h-5 text-12 leading-snug text-ink-soft">{value > 0 ? BOT_NAMES.slice(0, value).join('، ') : 'بلا حاسبة: بس البشر'}</p>
    </div>
  )
}

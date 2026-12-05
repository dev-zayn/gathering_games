import { Toggle } from 'radix-ui'
import { cn } from '@/lib/utils'

interface Props {
  title: string
  note: string
  on: boolean
  onChange: (next: boolean) => void
}

/** A house rule as a chunky switch: a row you press, with a knob that throws across. */
export function RuleSwitch({ title, note, on, onChange }: Props) {
  return (
    <Toggle.Root
      pressed={on}
      onPressedChange={onChange}
      className={cn(
        'flex min-h-13 w-full items-center gap-3 rounded-button border-2 px-3 py-1.5 text-start shadow-key transition outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-0.5 active:shadow-key-pressed',
        on ? 'border-gold-deep bg-gold-soft' : 'border-hairline-strong bg-velvet-raised',
      )}
    >
      <span className="flex min-w-0 flex-1 flex-col">
        <span className={cn('font-decree text-15 leading-tight', on ? 'text-gold-lit' : 'text-ink')}>{title}</span>
        <span className="text-11 leading-snug text-ink-soft">{note}</span>
      </span>
      <span aria-hidden className={cn('relative h-7 w-12 shrink-0 rounded-full border-2 border-paper-ink/60 transition', on ? 'gold-face' : 'bg-velvet-deep')}>
        <span className={cn('absolute top-0.5 size-5 rounded-full border border-paper-ink/60 bg-paper-lit shadow-key transition-all duration-200 ease-out-back', on ? 'start-5.5' : 'start-0.5')} />
      </span>
    </Toggle.Root>
  )
}

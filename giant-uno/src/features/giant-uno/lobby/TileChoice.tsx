import { useId } from 'react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'
import type { Choice } from '../data/setup-choices'

interface Props<V extends string | number> {
  title: string
  value: V
  choices: readonly Choice<V>[]
  onChange: (value: V) => void
}

const COLS: Record<number, string> = { 2: 'grid-cols-2', 3: 'grid-cols-3', 5: 'grid-cols-5' }

/** One setting of the setup: its question, then a tile a choice (a line under each, when it has one). */
export function TileChoice<V extends string | number>({ title, value, choices, onChange }: Props<V>) {
  const id = useId()
  return (
    <div className="flex flex-col gap-2">
      <h2 id={id} className="font-display text-20 leading-tight">
        {title}
      </h2>
      <ToggleGroup
        type="single"
        variant="tile"
        size="lg"
        aria-labelledby={id}
        value={String(value)}
        onValueChange={(v) => {
          const picked = choices.find((c) => String(c.value) === v)
          if (picked) onChange(picked.value)
        }}
        className={cn('grid gap-2', COLS[choices.length] ?? 'grid-cols-2')}
      >
        {choices.map((c) => (
          <ToggleGroupItem key={String(c.value)} value={String(c.value)} className="h-auto min-h-12 flex-col gap-0.5 py-2 whitespace-normal">
            <span className="font-display text-18 leading-tight">{c.title}</span>
            {c.note && <span className="text-11 font-medium text-ink-soft">{c.note}</span>}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}

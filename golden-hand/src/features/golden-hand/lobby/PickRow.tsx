import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

interface Choice<V extends string | number> {
  value: V
  title: string
  note?: string
}

interface Props<V extends string | number> {
  title: string
  note?: string
  choices: readonly Choice<V>[]
  value: V
  onChange: (next: V) => void
  columns: 'grid-cols-2' | 'grid-cols-3' | 'grid-cols-4'
}

/** A row of chunky picks; the picked one takes the gold. */
export function PickRow<V extends string | number>({ title, note, choices, value, onChange, columns }: Props<V>) {
  return (
    <div className="flex flex-col gap-1.5">
      <h3 className="font-decree text-16 leading-tight text-ink">{title}</h3>
      <ToggleGroup
        type="single"
        value={String(value)}
        onValueChange={(v) => {
          const picked = choices.find((c) => String(c.value) === v)
          if (picked) onChange(picked.value)
        }}
        className={`grid ${columns}`}
      >
        {choices.map((c) => (
          <ToggleGroupItem
            key={c.value}
            value={String(c.value)}
            className="h-auto min-h-12 min-w-0 flex-col gap-0 rounded-button border-2 border-hairline-strong bg-velvet-raised px-1 py-1.5 whitespace-normal text-ink-soft shadow-key transition data-[state=on]:translate-y-0.5 data-[state=on]:border-gold-deep data-[state=on]:gold-face data-[state=on]:text-gold-ink data-[state=on]:shadow-key-pressed"
          >
            <span className="font-decree text-15 leading-tight">{c.title}</span>
            {c.note && <span className="text-10 leading-tight font-medium opacity-80">{c.note}</span>}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      {note && <p className="text-12 leading-snug text-ink-faint">{note}</p>}
    </div>
  )
}

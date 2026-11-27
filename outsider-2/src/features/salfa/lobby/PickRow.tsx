import type { ReactNode } from 'react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

interface Props<T extends string> {
  label: string
  hint?: string
  value: T
  choices: readonly { value: T; label: ReactNode }[]
  onChange: (value: T) => void
}

/** One setting: its name, then its choices as paper tiles, the picked one indigo. */
export function PickRow<T extends string>({ label, hint, value, choices, onChange }: Props<T>) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-display text-16 leading-tight text-ink">{label}</span>
      <ToggleGroup
        type="single"
        variant="tile"
        value={value}
        onValueChange={(v) => {
          if (v) onChange(v as T)
        }}
        className="grid w-full auto-cols-fr grid-flow-col"
      >
        {choices.map((c) => (
          <ToggleGroupItem key={c.value} value={c.value} className="h-11 px-2 text-14">
            {c.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      {hint && <span className="text-12 leading-snug text-ink-faint">{hint}</span>}
    </div>
  )
}

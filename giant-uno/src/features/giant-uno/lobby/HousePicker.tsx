import { HOUSE_RULES } from '@shared/data/deck'
import type { UnoHouseRule } from '@shared/protocol'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const HOUSES = Object.entries(HOUSE_RULES) as [UnoHouseRule, (typeof HOUSE_RULES)[UnoHouseRule]][]

interface Props {
  value: UnoHouseRule
  onChange: (house: UnoHouseRule) => void
}

/** What the two blank cards do: a tile a rule, and how the picked one plays. */
export function HousePicker({ value, onChange }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="font-display text-20 leading-tight">جوكر القاعدة يسوّي…</h2>
      <ToggleGroup
        type="single"
        variant="tile"
        size="lg"
        value={value}
        onValueChange={(v) => {
          const h = HOUSES.find(([id]) => id === v)
          if (h) onChange(h[0])
        }}
        className="grid grid-cols-2 gap-2"
      >
        {HOUSES.map(([id, rule]) => (
          <ToggleGroupItem key={id} value={id} className="h-auto min-h-12 py-2 font-display text-18 leading-tight whitespace-normal last:col-span-2">
            {rule.title}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <p className="text-13 leading-relaxed text-ink-soft">{HOUSE_RULES[value].how}</p>
    </div>
  )
}

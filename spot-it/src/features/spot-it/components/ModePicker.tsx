import { Board } from '@/components/souq/Board'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { MODES } from '../data/modes'
import { spotStore, useSpotOptions } from '../spot-store'
import { ModeIcon } from './ModeIcon'

/** The host's pick of the box's five mini-games, painted boards on the jute, kept on their phone. */
export function ModePicker() {
  const { mode } = useSpotOptions()
  const picked = MODES.find((m) => m.id === mode)
  return (
    <Board className="flex flex-col gap-3">
      <h2 className="font-sign text-24 leading-none">شنو نلعب؟</h2>
      <ToggleGroup
        type="single"
        variant="tile"
        value={mode}
        onValueChange={(v) => {
          const next = MODES.find((m) => m.id === v)
          if (next) spotStore.set({ mode: next.id })
        }}
        className="grid grid-cols-2 gap-3"
      >
        {MODES.map((m) => (
          <ToggleGroupItem
            key={m.id}
            value={m.id}
            className="group h-auto flex-col items-start gap-1 px-3 pt-2.5 pb-2 text-start whitespace-normal last:col-span-2"
          >
            <span className="flex items-center gap-1.5 font-sign text-20 leading-none">
              <ModeIcon mode={m.id} className="size-5 text-sumac group-data-[state=on]:text-turmeric-lit" />
              {m.title}
            </span>
            <span className="text-12 font-medium text-ink-soft group-data-[state=on]:text-teal-soft">{m.goal}</span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      {picked && <p className="text-14 leading-relaxed text-ink-soft">{picked.how}</p>}
    </Board>
  )
}

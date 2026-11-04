import { ROLE_NAMES } from '@shared/data/names'
import { COUP_WINS, type CoupFifth, type CoupOptions } from '@shared/protocol'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { optionsStore, useOptions } from '../options-store'
import { Emblem } from './Emblem'

const WINS_WORDS: Record<CoupOptions['wins'], { title: string; note: string }> = {
  1: { title: 'لعبة وحدة', note: 'سريعة' },
  2: { title: 'اللي يربح 2', note: 'متوسطة' },
  3: { title: 'اللي يربح 3', note: 'طويلة' },
}

const FIFTH_WORDS: Record<CoupFifth, string> = {
  ambassador: 'يسحب ورقتين ويبدّل',
  inquisitor: 'يبدّل وحدة، لو يفتّش ورقة غيره',
}

/** The set-up, kept on this phone: how many games to win, and who sits fifth at court. */
export function OptionsPicker() {
  const options = useOptions()
  const set = (patch: Partial<CoupOptions>) => {
    optionsStore.set((o) => ({ ...o, ...patch }))
  }
  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-2">
        <h3 className="text-14 font-semibold text-ink-soft">لحد كم نلعب؟</h3>
        <ToggleGroup
          type="single"
          variant="tile"
          value={String(options.wins)}
          onValueChange={(v) => {
            const wins = COUP_WINS.find((w) => String(w) === v)
            if (wins) set({ wins })
          }}
          className="grid grid-cols-3"
        >
          {COUP_WINS.map((w) => (
            <ToggleGroupItem key={w} value={String(w)} className="h-auto flex-col gap-0.5 py-2 whitespace-normal">
              <span className="text-14 font-semibold">{WINS_WORDS[w].title}</span>
              <span className="text-11 font-normal text-ink-faint">{WINS_WORDS[w].note}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-14 font-semibold text-ink-soft">الشخصية الخامسة</h3>
        <ToggleGroup
          type="single"
          variant="tile"
          value={options.fifth}
          onValueChange={(v) => {
            if (v === 'ambassador' || v === 'inquisitor') set({ fifth: v })
          }}
          className="grid grid-cols-2"
        >
          {(['ambassador', 'inquisitor'] as const).map((role) => (
            <ToggleGroupItem key={role} value={role} className="h-auto flex-col gap-1 py-2.5 whitespace-normal">
              <Emblem role={role} className="size-8" />
              <span className="font-decree text-15 font-bold">{ROLE_NAMES[role]}</span>
              <span className="text-11 font-normal text-ink-faint">{FIFTH_WORDS[role]}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    </div>
  )
}

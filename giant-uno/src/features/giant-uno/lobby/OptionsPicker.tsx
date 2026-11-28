import type { UnoOptions } from '@shared/protocol'
import { SCORINGS, TARGETS } from '../data/setup-choices'
import { unoStore, useUnoOptions } from '../uno-store'
import { HousePicker } from './HousePicker'
import { TileChoice } from './TileChoice'

/** The host's setup, kept on their phone: how long, how it counts, and what the blank cards do. */
export function OptionsPicker() {
  const options = useUnoOptions()
  const set = (patch: Partial<UnoOptions>) => {
    unoStore.set((o) => ({ ...o, ...patch }))
  }
  return (
    <section className="flex flex-col gap-4 rounded-card border-2 border-ink bg-cream p-4 text-ink shadow-hard-lg">
      <TileChoice
        title="كم نلعب؟"
        value={options.target}
        choices={TARGETS}
        onChange={(target) => {
          set({ target })
        }}
      />
      <TileChoice
        title="شلون نحسب؟"
        value={options.scoring}
        choices={SCORINGS}
        onChange={(scoring) => {
          set({ scoring })
        }}
      />
      <HousePicker
        value={options.house}
        onChange={(house) => {
          set({ house })
        }}
      />
    </section>
  )
}

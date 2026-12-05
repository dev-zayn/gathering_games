import { KIND_NAMES, type HouseRules as Rules, type Kind, type Target } from '@shared/domino'
import { PickRow } from './PickRow'
import { RuleSwitch } from './RuleSwitch'

const KINDS: readonly { value: Kind; title: string; note: string }[] = [
  { value: 'draw', title: KIND_NAMES.draw, note: 'من لا يركب له حجر يسحب من الكومة' },
  { value: 'block', title: KIND_NAMES.block, note: 'لا كومة: من لا يركب له حجر يدق' },
]

const TARGETS: readonly { value: Target; title: string; note?: string }[] = [
  { value: 0, title: 'جولة', note: 'واحدة' },
  { value: 50, title: '50' },
  { value: 100, title: '100' },
  { value: 150, title: '150' },
]

/** The house rules: draw or block, the points that win the match, and teams when four sit. */
export function HouseRules({ rules, seats, onChange }: { rules: Rules; seats: number; onChange: (next: Rules) => void }) {
  return (
    <div className="flex flex-col gap-3">
      <PickRow<Kind> title="نوع اللعب" columns="grid-cols-2" choices={KINDS} value={rules.kind} onChange={(kind) => { onChange({ ...rules, kind }) }} />
      <PickRow<Target> title="الفوز عند" note="نقاط تكسب المباراة" columns="grid-cols-4" choices={TARGETS} value={rules.target} onChange={(target) => { onChange({ ...rules, target }) }} />
      {seats === 4 && (
        <RuleSwitch
          title="فريقان"
          note="كل لاعب وشريكه المقابل له، بنقاط واحدة"
          on={rules.teams}
          onChange={(teams) => {
            onChange({ ...rules, teams })
          }}
        />
      )}
    </div>
  )
}

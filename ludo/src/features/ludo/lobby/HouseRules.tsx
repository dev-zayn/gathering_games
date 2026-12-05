import type { HouseRules as Rules } from '@shared/ludo'
import { RuleSwitch } from './RuleSwitch'

const SWITCHES: readonly { key: keyof Rules; title: string; note: string }[] = [
  { key: 'captureBonus', title: 'الضرب يمنح رمية', note: 'من يضرب حجرًا يرمي مرة أخرى' },
  { key: 'homeBonus', title: 'الوصول يمنح رمية', note: 'من يوصل حجرًا إلى البيت يرمي مرة أخرى' },
  { key: 'blocks', title: 'الحواجز', note: 'حجران من لون واحد يسدّان الخانة على الآخرين' },
  { key: 'playOn', title: 'حتى آخر لاعب', note: 'تستمر اللعبة بعد الفائز لتُحسم كل المراكز' },
]

/** The house rules as four switches. */
export function HouseRules({ rules, onChange }: { rules: Rules; onChange: (next: Rules) => void }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-decree text-16 leading-tight text-ink">قواعد البيت</h3>
      {SWITCHES.map((s) => (
        <RuleSwitch
          key={s.key}
          title={s.title}
          note={s.note}
          on={rules[s.key]}
          onChange={(on) => {
            onChange({ ...rules, [s.key]: on })
          }}
        />
      ))}
    </div>
  )
}

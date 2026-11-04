import type { MonopolyOptions } from '@shared/protocol'
import { patchOptions, useOptions } from './options-store'
import { PickRow } from './PickRow'
import { RuleSwitch } from './RuleSwitch'

const RENT = [
  { value: 'ask', title: 'اطلبه بنفسك', note: 'قاعدة العلبة' },
  { value: 'auto', title: 'تلقائي', note: 'البنك يجمعه' },
] as const

const LENGTH = [
  { value: 0, title: 'لآخر واحد' },
  { value: 30, title: '30', note: 'دقيقة' },
  { value: 60, title: '60', note: 'دقيقة' },
  { value: 90, title: '90', note: 'دقيقة' },
] as const

/** The set-up, kept on this phone: the rent's way, how long, and the house rules. */
export function OptionsPicker() {
  const options = useOptions()
  return (
    <div className="flex flex-col gap-3.5">
      <PickRow<MonopolyOptions['rent']>
        title="الإيجار"
        columns="grid-cols-2"
        choices={RENT}
        value={options.rent}
        onChange={(rent) => {
          patchOptions({ rent })
        }}
      />
      <PickRow<MonopolyOptions['limitMin']>
        title="طول اللعبة"
        note="بكل الأحوال، المنصة تگطع الجولة بعد ساعتين."
        columns="grid-cols-4"
        choices={LENGTH}
        value={options.limitMin}
        onChange={(limitMin) => {
          patchOptions({ limitMin })
        }}
      />
      <div className="flex flex-col gap-1.5">
        <h3 className="flex items-baseline gap-2 font-decree text-16 leading-tight text-ink">
          قواعد البيت
          <span className="font-sans text-11 font-normal text-ink-faint">مو من العلبة، على كيفكم</span>
        </h3>
        <RuleSwitch
          title="جيبة الگراج"
          note="الضرائب والغرامات تتجمع، واللي يوگف بالگراج ياخذها"
          on={options.pot}
          onChange={(pot) => {
            patchOptions({ pot })
          }}
        />
        <RuleSwitch
          title="انطلق بالضبط 400"
          note="توگف بالضبط على انطلق؟ تستلم 400 بدل 200"
          on={options.goDouble}
          onChange={(goDouble) => {
            patchOptions({ goDouble })
          }}
        />
        <RuleSwitch
          title="بداية سريعة"
          note="طابوين ببلاش لكل واحد، حتى يبدي التبادل أسرع"
          on={options.quickStart}
          onChange={(quickStart) => {
            patchOptions({ quickStart })
          }}
        />
      </div>
    </div>
  )
}

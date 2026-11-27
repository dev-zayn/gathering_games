import { Keyboard, Mic } from 'lucide-react'
import { PickRow } from './PickRow'
import { patchSetup, useSetup } from './setup-store'

const HANDS = [
  { value: '1', label: 'دور' },
  { value: '3', label: '3 أدوار' },
  { value: '5', label: '5 أدوار' },
  { value: '0', label: 'كل واحد مرة' },
] as const

/** How the questions go and how long the game runs. */
export function SetupPanel() {
  const setup = useSetup()
  return (
    <div className="flex flex-col gap-3.5">
      <PickRow
        label="شلون تسألون؟"
        hint={setup.mode === 'talk' ? 'گاعدين سوة أو على مكالمة: تسألون بصوت عالي، والموبايل يگول منو يسأل منو.' : 'كل واحد بمكانه: السؤال والجواب ينكتبون ويطلعون على كل الموبايلات.'}
        value={setup.mode}
        choices={[
          { value: 'talk', label: (<><Mic className="size-4" />بالحچي</>) },
          { value: 'type', label: (<><Keyboard className="size-4" />بالكتابة</>) },
        ]}
        onChange={(mode) => {
          patchSetup({ mode })
        }}
      />
      <PickRow
        label="كم دور؟"
        hint={setup.hands === 0 ? 'كل لاعب يطلع برا السالفة مرة وحدة.' : undefined}
        value={String(setup.hands) as (typeof HANDS)[number]['value']}
        choices={HANDS}
        onChange={(v) => {
          patchSetup({ hands: Number(v) as 0 | 1 | 3 | 5 })
        }}
      />
      <PickRow
        label="كم لفّة أسئلة؟"
        value={String(setup.rings) as '1' | '2'}
        choices={[
          { value: '1', label: 'لفّة وحدة' },
          { value: '2', label: 'لفّتين' },
        ]}
        onChange={(v) => {
          patchSetup({ rings: v === '2' ? 2 : 1 })
        }}
      />
    </div>
  )
}

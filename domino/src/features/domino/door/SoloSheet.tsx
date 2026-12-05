import { Play } from 'lucide-react'
import { LEVEL_NAMES } from '@shared/domino'
import { BOT_LEVELS, type BotLevel } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { playSolo } from '@/lib/realtime/connection'
import { HouseRules } from '../lobby/HouseRules'
import { PickRow } from '../lobby/PickRow'
import { patchSetup, soloOptions, useSetup, type People } from '../lobby/setup-store'
import { SlabSheet } from '../sheets/SlabSheet'

const PEOPLE: readonly { value: People; title: string; note: string }[] = [
  { value: 'computer', title: 'ضد الكمبيوتر', note: 'أنت وحدك' },
  { value: 'friends', title: 'مع أصدقاء', note: 'تتناقلون الهاتف' },
]

const PLAYERS = [2, 3, 4].map((n) => ({ value: n as 2 | 3 | 4, title: String(n), note: 'لاعبين' }))

const LEVELS: readonly { value: BotLevel; title: string; note: string }[] = BOT_LEVELS.map((l) => ({
  value: l,
  title: LEVEL_NAMES[l],
  note: l === 'easy' ? 'يضع أي حجر يركب' : l === 'medium' ? 'يتخلّص من الثقيل' : 'يتذكر ما ينقص كل يد',
}))

/** A game on this phone: how many, against the computer or friends passing it, the level, the house rules. */
export function SoloSheet({ onClose }: { onClose: () => void }) {
  const setup = useSetup()
  return (
    <SlabSheet
      title="العب على هذا الهاتف"
      bare
      onClose={onClose}
      footer={
        <Button size="xl" className="w-full font-decree text-22" onClick={() => { playSolo(soloOptions(setup)) }}>
          <Play />
          ابدأ اللعب
        </Button>
      }
    >
      <div className="flex flex-col gap-4">
        <PickRow<People> title="من يلعب؟" columns="grid-cols-2" choices={PEOPLE} value={setup.people} onChange={(people) => { patchSetup({ people }) }} />
        <PickRow<2 | 3 | 4> title="عدد اللاعبين" columns="grid-cols-3" choices={PLAYERS} value={setup.players} onChange={(players) => { patchSetup({ players }) }} />
        {setup.people === 'computer' && (
          <PickRow<BotLevel> title="مستوى الكمبيوتر" columns="grid-cols-3" choices={LEVELS} value={setup.soloLevel} onChange={(soloLevel) => { patchSetup({ soloLevel }) }} />
        )}
        <HouseRules rules={setup.rules} seats={setup.players} onChange={(rules) => { patchSetup({ rules }) }} />
      </div>
    </SlabSheet>
  )
}

import { Dices } from 'lucide-react'
import { COLOURS, COLOUR_NAMES, LEVEL_NAMES } from '@shared/ludo'
import { BOT_LEVELS, type BotLevel } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { playSolo } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { Pawn } from '../art'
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
  note: l === 'easy' ? 'يحرّك أي حجر' : l === 'medium' ? 'يفكر في خطوته' : 'يحسب كل خطر',
}))

/** A game on this phone: how many, against the computer or friends passing it, the level, this phone's colour, the house rules. */
export function SoloSheet({ onClose }: { onClose: () => void }) {
  const setup = useSetup()
  return (
    <SlabSheet
      title="العب على هذا الهاتف"
      bare
      onClose={onClose}
      footer={
        <Button size="xl" className="w-full font-decree text-22" onClick={() => { playSolo(soloOptions(setup)) }}>
          <Dices />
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
        <div className="flex flex-col gap-1.5">
          <h3 className="font-decree text-16 leading-tight text-ink">{setup.people === 'computer' ? 'لونك' : 'لون اللاعب الأول'}</h3>
          <div className="grid grid-cols-4 gap-2">
            {COLOURS.map((c) => (
              <Button
                key={c}
                variant="outline"
                aria-pressed={setup.colour === c}
                aria-label={COLOUR_NAMES[c]}
                onClick={() => { patchSetup({ colour: c }) }}
                className={cn('h-16 rounded-card border-2 wood-face shadow-key', setup.colour === c ? 'border-gold bg-gold-soft' : 'border-hairline-strong')}
              >
                <Pawn colour={c} className="size-11" />
              </Button>
            ))}
          </div>
        </div>
        <HouseRules rules={setup.rules} onChange={(rules) => { patchSetup({ rules }) }} />
      </div>
    </SlabSheet>
  )
}

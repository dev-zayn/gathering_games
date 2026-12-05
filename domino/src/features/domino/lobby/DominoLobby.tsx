import { LEVEL_NAMES } from '@shared/domino'
import { BOT_LEVELS, type BotLevel, type Clock } from '@shared/protocol'
import { StartBar } from '@/features/room/components/StartBar'
import { realtime } from '@/lib/realtime/connection'
import { Tile } from '../art'
import { HouseRules } from './HouseRules'
import { PickRow } from './PickRow'
import { botsFor, patchSetup, roomOptions, useSetup } from './setup-store'

const CLOCK_CHOICES: readonly { value: Clock; title: string; note: string }[] = [
  { value: 20, title: '20 ثانية', note: 'سريعة' },
  { value: 45, title: '45 ثانية', note: 'مريحة' },
  { value: 0, title: 'بلا مهلة', note: 'على راحتكم' },
]

const LEVELS = BOT_LEVELS.map((l) => ({ value: l, title: LEVEL_NAMES[l] }))

/** The room's lobby: the host sets the clock, the computer's seats and the house rules; the others wait. */
export function DominoLobby({ isHost, present }: { isHost: boolean; present: number }) {
  const setup = useSetup()
  const free = Math.max(0, 4 - present)
  const bots = botsFor(setup, present)
  const botChoices = Array.from({ length: free + 1 }, (_, n) => ({ value: n, title: n === 0 ? 'لا أحد' : String(n) }))
  return (
    <>
      {isHost ? (
        <section className="flex flex-col gap-3.5 rounded-card border-2 border-lapis wood-face p-3.5 shadow-slab">
          <h2 className="flex items-center gap-2 font-decree text-22 leading-tight text-gold-lit">
            <Tile a={6} b={6} className="h-6 w-12" />
            إعداد اللعبة
          </h2>
          <PickRow<Clock> title="مهلة الدور" columns="grid-cols-3" choices={CLOCK_CHOICES} value={setup.clock} onChange={(clock) => { patchSetup({ clock }) }} />
          {free > 0 && (
            <PickRow<number>
              title="الكمبيوتر في المقاعد الفارغة"
              columns={free + 1 >= 4 ? 'grid-cols-4' : free + 1 === 3 ? 'grid-cols-3' : 'grid-cols-2'}
              choices={botChoices}
              value={bots}
              onChange={(n) => { patchSetup({ bots: n }) }}
            />
          )}
          {bots > 0 && <PickRow<BotLevel> title="مستوى الكمبيوتر" columns="grid-cols-3" choices={LEVELS} value={setup.level} onChange={(level) => { patchSetup({ level }) }} />}
          <HouseRules rules={setup.rules} seats={Math.min(4, present + bots)} onChange={(rules) => { patchSetup({ rules }) }} />
        </section>
      ) : (
        <p className="animate-lay-down rounded-card paper-face p-3 text-center font-deed text-18 leading-snug shadow-court">صاحب الغرفة يُعدّ اللعبة… اغسلوا الأحجار</p>
      )}
      <StartBar isHost={isHost} present={present + bots} min={2} max={4} onStart={() => { realtime.start(roomOptions(setup, present)) }} />
    </>
  )
}

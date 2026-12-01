import { useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useIntroOpen } from '@/features/intro/intro-store'
import { ItemArt } from '@/features/babylon/art/items'
import { KeeperArt } from '@/features/babylon/art/keepers'
import { Rosette } from '@/features/babylon/art/props'
import { CardFan } from '@/features/babylon/door/CardFan'
import { DoorBar } from '@/features/babylon/door/DoorBar'
import { DoorScene } from '@/features/babylon/door/DoorScene'
import { DoorTitle } from '@/features/babylon/door/DoorTitle'
import { MenuKey } from '@/features/babylon/door/MenuKey'
import { ModeTile } from '@/features/babylon/door/ModeTile'
import { RISE, STAGGER } from '@/features/babylon/door/door-motion'
import { RulesSheet } from '@/features/babylon/sheets/RulesSheet'
import { hasSoloSave, playSolo, resumeSolo, useRealtime } from '@/lib/realtime/connection'
import { FriendsSheet } from './FriendsSheet'
import { TournamentSheet } from './TournamentSheet'

type DoorSheet = 'friends' | 'tournament' | 'rules'

const SOLO = { gates: 8, solo: true } as const

/**
 * The game opened on its own, outside a room: its title screen. The glazed gold title,
 * the Ishtar Gate with a hand in its doorway, then the ways to play: carry on the last
 * run, one big key (a race with friends in گعدة, a run alone outside it), and the others
 * as tiles. The rules and the sound are round keys up top.
 */
export function FrontDoor() {
  const { me, inApp, tournaments } = useRealtime()
  const open = useIntroOpen()
  const still = useReducedMotion()
  const [sheet, setSheet] = useState<DoorSheet | null>(null)
  const [saved] = useState(hasSoloSave)
  const close = () => {
    setSheet(null)
  }
  const to = (s: DoorSheet) => () => {
    setSheet(s)
  }
  const alone = () => {
    playSolo(SOLO)
  }

  return (
    <>
      <m.div variants={STAGGER} initial={still ? false : 'out'} animate={open || still ? 'in' : 'out'} className="flex min-h-dvh flex-1 flex-col px-4 pt-safe-2 pb-safe-4 sm:min-h-0">
        <DoorBar name={me?.nickname ?? null} onRules={to('rules')} />
        <DoorTitle />
        <DoorScene />

        <nav aria-label="شلون تلعب" className="flex flex-col">
          {saved && (
            <m.div variants={RISE} className="pt-4 short:pt-2">
              <Button
                variant="outline"
                onClick={resumeSolo}
                className="h-14 w-full rounded-sheet border-3 border-turquoise-deep turquoise-face font-decree text-22 text-paper-lit shadow-key short:h-12 active:translate-y-0.5 active:shadow-key-pressed"
              >
                <RotateCcw className="size-5.5" />
                كمّل رحلتك
              </Button>
            </m.div>
          )}
          {inApp ? (
            <>
              <MenuKey title="سباق ويّا ربعك" note="نفس الورق للكل، واللي يوصل أبعد يفوز" art={<CardFan className="h-22" />} onClick={to('friends')} />
              <div className={tournaments ? 'grid grid-cols-3 gap-2' : 'grid grid-cols-2 gap-3'}>
                <ModeTile title="رحلة وحدك" note={tournaments ? 'ثمان بوابات' : 'ثمان بوابات لبابل'} narrow={tournaments} art={<KeeperArt id="lion" className="size-full" />} onClick={alone} />
                <ModeTile title="القواعد" note={tournaments ? 'شلون تنحسب' : 'شلون تنحسب الأيادي'} narrow={tournaments} art={<ItemArt id="tablet:straight" className="size-full" />} onClick={to('rules')} />
                {tournaments && <ModeTile title="بطولة" note="خروج أو دوري" narrow art={<Rosette className="size-full" />} onClick={to('tournament')} />}
              </div>
            </>
          ) : (
            <>
              <MenuKey title="ابدأ الرحلة" note="ثمان بوابات بينك وبين بابل" art={<CardFan className="h-22" />} onClick={alone} />
              <div className="grid grid-cols-2 gap-3">
                <ModeTile title="القواعد" note="شلون تنحسب الأيادي" art={<ItemArt id="tablet:straight" className="size-full" />} onClick={to('rules')} />
                <ModeTile title="الحراس" note="عشرة، لكل واحد لعنة" art={<KeeperArt id="dragon" className="size-full" />} onClick={to('rules')} />
              </div>
            </>
          )}
        </nav>
        {!inApp && (
          <m.p variants={RISE} className="pt-4 text-center text-12 text-ink-faint">
            السباق ويّا ربعك والبطولات تشتغل داخل تطبيق گعدة.
          </m.p>
        )}
      </m.div>

      <AnimatePresence>
        {sheet === 'friends' && <FriendsSheet key="friends" onClose={close} />}
        {sheet === 'tournament' && <TournamentSheet key="tournament" onClose={close} />}
        {sheet === 'rules' && <RulesSheet key="rules" onClose={close} />}
      </AnimatePresence>
    </>
  )
}

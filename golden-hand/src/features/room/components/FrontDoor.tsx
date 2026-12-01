import { useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useIntroOpen } from '@/features/intro/intro-store'
import { ItemArt } from '@/features/golden-hand/art/items'
import { DealerArt } from '@/features/golden-hand/art/dealers'
import { Sunburst } from '@/features/golden-hand/art/props'
import { CardFan } from '@/features/golden-hand/door/CardFan'
import { DoorBar } from '@/features/golden-hand/door/DoorBar'
import { DoorScene } from '@/features/golden-hand/door/DoorScene'
import { DoorTitle } from '@/features/golden-hand/door/DoorTitle'
import { MenuKey } from '@/features/golden-hand/door/MenuKey'
import { ModeTile } from '@/features/golden-hand/door/ModeTile'
import { RISE, STAGGER } from '@/features/golden-hand/door/door-motion'
import { RulesSheet } from '@/features/golden-hand/sheets/RulesSheet'
import { hasSoloSave, playSolo, resumeSolo, useRealtime } from '@/lib/realtime/connection'
import { FriendsSheet } from './FriendsSheet'
import { TournamentSheet } from './TournamentSheet'

type DoorSheet = 'friends' | 'tournament' | 'rules'

const SOLO = { floors: 8, solo: true } as const

/**
 * The game opened on its own, outside a room: its title screen. The gold title, the
 * club's entrance with a hand in its doorway, then the ways to play: carry on the last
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

        <nav aria-label="طرق اللعب" className="flex flex-col">
          {saved && (
            <m.div variants={RISE} className="pt-4 short:pt-2">
              <Button
                variant="outline"
                onClick={resumeSolo}
                className="h-14 w-full rounded-sheet border-3 border-turquoise-deep turquoise-face font-decree text-22 text-paper-lit shadow-key short:h-12 active:translate-y-0.5 active:shadow-key-pressed"
              >
                <RotateCcw className="size-5.5" />
                أكمل سهرتك
              </Button>
            </m.div>
          )}
          {inApp ? (
            <>
              <MenuKey title="سباق مع أصدقائك" note="الأوراق نفسها للجميع، ومن يصل أبعد يفوز" art={<CardFan className="h-22" />} onClick={to('friends')} />
              <div className={tournaments ? 'grid grid-cols-3 gap-2' : 'grid grid-cols-2 gap-3'}>
                <ModeTile title="سهرة وحدك" note={tournaments ? 'ثمانية طوابق' : 'ثمانية طوابق حتى القمة'} narrow={tournaments} art={<DealerArt id="baroness" className="size-full" />} onClick={alone} />
                <ModeTile title="القواعد" note={tournaments ? 'كيف تُحسب' : 'كيف تُحسب الأيدي'} narrow={tournaments} art={<ItemArt id="ticket:straight" className="size-full" />} onClick={to('rules')} />
                {tournaments && <ModeTile title="بطولة" note="خروج أو دوري" narrow art={<Sunburst className="size-full" />} onClick={to('tournament')} />}
              </div>
            </>
          ) : (
            <>
              <MenuKey title="ابدأ السهرة" note="ثمانية طوابق بينك وبين القمة" art={<CardFan className="h-22" />} onClick={alone} />
              <div className="grid grid-cols-2 gap-3">
                <ModeTile title="القواعد" note="كيف تُحسب الأيدي" art={<ItemArt id="ticket:straight" className="size-full" />} onClick={to('rules')} />
                <ModeTile title="الموزّعون" note="عشرة، لكل منهم قاعدة" art={<DealerArt id="count" className="size-full" />} onClick={to('rules')} />
              </div>
            </>
          )}
        </nav>
        {!inApp && (
          <m.p variants={RISE} className="pt-4 text-center text-12 text-ink-faint">
            السباق مع الأصدقاء والبطولات متاحة داخل تطبيق گعدة.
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

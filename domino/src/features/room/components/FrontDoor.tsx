import { useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useIntroOpen } from '@/features/intro/intro-store'
import { Chip, Medal, Tile } from '@/features/domino/art'
import { DoorBar } from '@/features/domino/door/DoorBar'
import { DoorScene } from '@/features/domino/door/DoorScene'
import { DoorTitle } from '@/features/domino/door/DoorTitle'
import { MenuKey } from '@/features/domino/door/MenuKey'
import { ModeTile } from '@/features/domino/door/ModeTile'
import { RISE, STAGGER } from '@/features/domino/door/door-motion'
import { SoloSheet } from '@/features/domino/door/SoloSheet'
import { RulesSheet } from '@/features/domino/sheets/RulesSheet'
import { hasSoloSave, resumeSolo, useRealtime } from '@/lib/realtime/connection'
import { FriendsSheet } from './FriendsSheet'
import { TournamentSheet } from './TournamentSheet'

type DoorSheet = 'solo' | 'friends' | 'tournament' | 'rules'

/** A tile stood up as a mode tile's picture (a key sizes a bare svg itself: the span takes the size). */
const standing = (a: number, b: number) => (
  <span className="mx-auto block h-full w-1/2">
    <Tile a={a} b={b} vertical className="size-full" />
  </span>
)

/**
 * The game opened on its own, outside a room: its title screen. The title, a chain on
 * the table under the bulbs, then the ways to play: carry on the last game, one big key (friends in
 * گعدة, this phone outside it), and the others as tiles. The rules and the sound are
 * round keys up top.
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
  const chips = (
    <span dir="ltr" className="flex items-end -space-x-3">
      <Chip tone={0} className="size-12" />
      <Chip tone={1} pips={2} className="size-14" />
      <Chip tone={2} pips={3} className="size-12" />
    </span>
  )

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
                className="h-14 w-full rounded-sheet border-3 border-turquoise-deep turquoise-face font-decree text-22 text-gold-ink shadow-key short:h-12 active:translate-y-0.5 active:shadow-key-pressed"
              >
                <RotateCcw className="size-5.5" />
                أكمل لعبتك
              </Button>
            </m.div>
          )}
          {inApp ? (
            <>
              <MenuKey title="العب مع أصدقائك" note="من 2 إلى 4، كلٌّ على هاتفه" art={chips} onClick={to('friends')} />
              <div className={tournaments ? 'grid grid-cols-3 gap-2' : 'grid grid-cols-2 gap-3'}>
                <ModeTile title="على هذا الهاتف" note={tournaments ? 'كمبيوتر أو أصدقاء' : 'ضد الكمبيوتر أو مع أصدقاء'} narrow={tournaments} art={standing(5, 3)} onClick={to('solo')} />
                <ModeTile title="القواعد" note={tournaments ? 'كيف تُلعب' : 'كيف يُلعب الدومينو'} narrow={tournaments} art={standing(6, 6)} onClick={to('rules')} />
                {tournaments && <ModeTile title="بطولة" note="خروج أو دوري" narrow art={<Medal className="size-full" />} onClick={to('tournament')} />}
              </div>
            </>
          ) : (
            <>
              <MenuKey title="العب الآن" note="ضد الكمبيوتر أو مع أصدقاء على هذا الهاتف" art={chips} onClick={to('solo')} />
              <div className="grid grid-cols-2 gap-3">
                <ModeTile title="القواعد" note="كيف يُلعب الدومينو" art={standing(6, 6)} onClick={to('rules')} />
                <ModeTile title="قواعد البيت" note="سحب أو بلوك، والفرق" art={standing(4, 1)} onClick={to('solo')} />
              </div>
            </>
          )}
        </nav>
        {!inApp && (
          <m.p variants={RISE} className="pt-4 text-center text-12 text-ink-faint">
            اللعب مع الأصدقاء كلٌّ على هاتفه والبطولات متاحة داخل تطبيق گعدة.
          </m.p>
        )}
      </m.div>

      <AnimatePresence>
        {sheet === 'solo' && <SoloSheet key="solo" onClose={close} />}
        {sheet === 'friends' && <FriendsSheet key="friends" onClose={close} />}
        {sheet === 'tournament' && <TournamentSheet key="tournament" onClose={close} />}
        {sheet === 'rules' && <RulesSheet key="rules" onClose={close} />}
      </AnimatePresence>
    </>
  )
}

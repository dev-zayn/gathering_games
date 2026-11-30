import { useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useIntroOpen } from '@/features/intro/intro-store'
import { PieceArt } from '@/features/chess/art/pieces'
import { Crown, Scroll } from '@/features/chess/art/props'
import { DoorBar } from '@/features/chess/door/DoorBar'
import { DoorTitle } from '@/features/chess/door/DoorTitle'
import { LocalSheet } from '@/features/chess/door/LocalSheet'
import { MenuKey } from '@/features/chess/door/MenuKey'
import { ModeTile } from '@/features/chess/door/ModeTile'
import { RISE, STAGGER } from '@/features/chess/door/door-motion'
import { PieceTrio } from '@/features/chess/door/PieceTrio'
import { Showcase } from '@/features/chess/door/Showcase'
import { SoloSheet } from '@/features/chess/door/SoloSheet'
import { RulesSheet } from '@/features/chess/sheets/RulesSheet'
import { hasSoloSave, resumeSolo, useRealtime } from '@/lib/realtime/connection'
import { FriendsSheet } from './FriendsSheet'
import { TournamentSheet } from './TournamentSheet'

type DoorSheet = 'solo' | 'local' | 'friends' | 'tournament' | 'rules'

const TwoKings = () => (
  <span dir="ltr" className="flex size-full items-end justify-center">
    <PieceArt type="k" color="w" className="size-[70%] -rotate-6" />
    <PieceArt type="k" color="b" className="-ms-[28%] size-[70%] rotate-6" />
  </span>
)

/**
 * The game opened on its own, outside a room: a game's title screen. The brass title under the
 * lantern, a little board playing famous mates, then the ways to play: carry on the last game,
 * one big key (with friends in گعدة, against the computer outside it), and the others as tiles.
 * Each opens its set-up on a sheet. The rules and the sound are round keys up top.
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
  const computer = { title: 'ويّا الحاسبة', note: 'أبو جاسم، الأستاذ، الصولي', art: <PieceArt type="n" color="b" className="size-full" /> }
  const local = { title: 'بموبايل واحد', note: 'اثنين على نفس اللوحة', art: <TwoKings /> }

  return (
    <>
      <m.div variants={STAGGER} initial={still ? false : 'out'} animate={open || still ? 'in' : 'out'} className="flex min-h-dvh flex-1 flex-col px-4 pt-safe-2 pb-safe-4 sm:min-h-0">
        <DoorBar name={me?.nickname ?? null} onRules={to('rules')} />
        <DoorTitle />
        <Showcase open={open} />

        <nav aria-label="شلون تلعب" className="flex flex-col">
          {saved && (
            <m.div variants={RISE} className="pt-4 short:pt-2">
              <Button
                variant="outline"
                onClick={resumeSolo}
                className="h-14 w-full rounded-sheet border-3 border-turquoise-deep turquoise-face font-decree text-22 text-paper-lit shadow-key short:h-12 active:translate-y-0.5 active:shadow-key-pressed"
              >
                <RotateCcw className="size-5.5" />
                كمّل لعبتك
              </Button>
            </m.div>
          )}
          {inApp ? (
            <>
              <MenuKey title="العب ويّا ربعك" note="كل واحد بموبايله، بغرفة گعدة" art={<PieceTrio />} onClick={to('friends')} />
              <div className={tournaments ? 'grid grid-cols-3 gap-2' : 'grid grid-cols-2 gap-3'}>
                <ModeTile {...computer} narrow={tournaments} note={tournaments ? 'ثلاث مستويات' : computer.note} onClick={to('solo')} />
                <ModeTile {...local} narrow={tournaments} note={tournaments ? 'لوحة وحدة لاثنين' : local.note} onClick={to('local')} />
                {tournaments && <ModeTile title="بطولة" note="مواجهات أو دوري" narrow art={<Crown className="size-full" />} onClick={to('tournament')} />}
              </div>
            </>
          ) : (
            <>
              <MenuKey title="العب ويّا الحاسبة" note={computer.note} art={<PieceArt type="n" color="b" className="size-22" />} onClick={to('solo')} />
              <div className="grid grid-cols-2 gap-3">
                <ModeTile {...local} onClick={to('local')} />
                <ModeTile title="القواعد" note="شلون تمشي القطع" art={<Scroll className="size-full" />} onClick={to('rules')} />
              </div>
            </>
          )}
        </nav>
        {!inApp && (
          <m.p variants={RISE} className="pt-4 text-center text-12 text-ink-faint">
            اللعب ويّا ربعك والبطولات تشتغل داخل تطبيق گعدة.
          </m.p>
        )}
      </m.div>

      <AnimatePresence>
        {sheet === 'solo' && <SoloSheet key="solo" onClose={close} />}
        {sheet === 'local' && <LocalSheet key="local" onClose={close} />}
        {sheet === 'friends' && <FriendsSheet key="friends" onClose={close} />}
        {sheet === 'tournament' && <TournamentSheet key="tournament" onClose={close} />}
        {sheet === 'rules' && <RulesSheet key="rules" onClose={close} />}
      </AnimatePresence>
    </>
  )
}

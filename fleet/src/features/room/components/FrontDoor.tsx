import { useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useIntroOpen } from '@/features/intro/intro-store'
import { OfficerArt } from '@/features/fleet/art/officers'
import { Medal } from '@/features/fleet/art/props'
import { WeaponIcon } from '@/features/fleet/art/weapons'
import { UnitArt } from '@/features/fleet/art/units'
import { DoorBar } from '@/features/fleet/door/DoorBar'
import { DoorScene } from '@/features/fleet/door/DoorScene'
import { DoorTitle } from '@/features/fleet/door/DoorTitle'
import { MenuKey } from '@/features/fleet/door/MenuKey'
import { ModeTile } from '@/features/fleet/door/ModeTile'
import { RISE, STAGGER } from '@/features/fleet/door/door-motion'
import { SoloSheet } from '@/features/fleet/door/SoloSheet'
import { RulesSheet } from '@/features/fleet/sheets/RulesSheet'
import { hasSoloSave, resumeSolo, useRealtime } from '@/lib/realtime/connection'
import { FriendsSheet } from './FriendsSheet'
import { TournamentSheet } from './TournamentSheet'

type DoorSheet = 'solo' | 'friends' | 'tournament' | 'rules'

/**
 * The game opened on its own, outside a room: its title screen. The stencil title, the
 * radar console, then the ways to play: carry on the last battle, one big key (a friend
 * in گعدة, the computer outside it), and the others as tiles. The rules and the sound
 * are round keys up top.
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
  const ship = <UnitArt unit="battleship" tone="friend" className="w-full" />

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
                أكمل معركتك
              </Button>
            </m.div>
          )}
          {inApp ? (
            <>
              <MenuKey title="تحدَّ صديقًا" note="كل قائد على هاتفه، في غرفة گعدة" art={<span className="flex h-24 w-28 items-end">{ship}</span>} onClick={to('friends')} />
              <div className={tournaments ? 'grid grid-cols-3 gap-2' : 'grid grid-cols-2 gap-3'}>
                <ModeTile title="ضد الكمبيوتر" note={tournaments ? 'ثلاثة ضباط' : 'الملازم، الرائد، الأدميرال'} narrow={tournaments} art={<OfficerArt level="hard" className="size-full" />} onClick={to('solo')} />
                <ModeTile title="القواعد" note={tournaments ? 'كيف تُخاض' : 'كيف تُخاض المعركة'} narrow={tournaments} art={<WeaponIcon weapon="salvo" className="size-full" />} onClick={to('rules')} />
                {tournaments && <ModeTile title="بطولة" note="خروج أو دوري" narrow art={<Medal className="size-full" />} onClick={to('tournament')} />}
              </div>
            </>
          ) : (
            <>
              <MenuKey title="ضد الكمبيوتر" note="الملازم، الرائد، الأدميرال" art={<OfficerArt level="hard" className="size-22" />} onClick={to('solo')} />
              <div className="grid grid-cols-2 gap-3">
                <ModeTile title="القواعد" note="كيف تُخاض المعركة" art={<WeaponIcon weapon="salvo" className="size-full" />} onClick={to('rules')} />
                <ModeTile title="الأسلحة الخاصة" note="في المعركة المتقدمة" art={<WeaponIcon weapon="raid" className="size-full" />} onClick={to('rules')} />
              </div>
            </>
          )}
        </nav>
        {!inApp && (
          <m.p variants={RISE} className="pt-4 text-center text-12 text-ink-faint">
            اللعب مع الأصدقاء والبطولات متاح داخل تطبيق گعدة.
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

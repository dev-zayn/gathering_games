import { useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { CardFan } from '@/features/door/CardFan'
import { DoorBar } from '@/features/door/DoorBar'
import { Emoji } from '@/features/door/Emoji'
import { FriendsSheet } from '@/features/door/FriendsSheet'
import { Logo } from '@/features/door/Logo'
import { MenuKey } from '@/features/door/MenuKey'
import { ModeTile } from '@/features/door/ModeTile'
import { RulesSheet } from '@/features/door/RulesSheet'
import { Showcase } from '@/features/door/Showcase'
import { SoloSheet } from '@/features/door/SoloSheet'
import { TournamentSheet } from '@/features/door/TournamentSheet'
import { SLAP, STAGGER } from '@/features/door/door-motion'
import { useIntroOpen } from '@/features/intro/intro-store'
import { useSoloBest } from '@/lib/solo/solo-score'
import { useRealtime } from '@/lib/realtime/connection'

type DoorSheet = 'friends' | 'solo' | 'tournament' | 'rules'

/**
 * The game opened on its own, outside a room: a title screen on one screen,
 * no scroll. A hello and the rules' key, the logo, a hand played out on the
 * pile by itself, then the ways in where the thumb is: one gold key for a
 * room with friends, and tiles for a game against the computer on this phone
 * and a league (the rules, in an app without tournaments). Outside گعدة the
 * rooms are shut, so the big key is the computer. Each opens a sheet.
 */
export function FrontDoor() {
  const { me, inApp, tournaments } = useRealtime()
  const best = useSoloBest()
  const open = useIntroOpen()
  const still = useReducedMotion()
  const [sheet, setSheet] = useState<DoorSheet | null>(null)
  const show = (s: DoorSheet) => () => {
    setSheet(s)
  }
  const close = () => {
    setSheet(null)
  }
  const soloNote = best === null ? 'ويّا 1 لـ 5 لاعبين كمبيوتر' : `أعلى نقاطك ${String(best)}`
  const robot = <Emoji glyph="🤖" className="text-48 short:text-40" />

  return (
    <>
      <m.div
        variants={STAGGER}
        initial={still ? false : 'out'}
        animate={open || still ? 'in' : 'out'}
        className="flex min-h-dvh flex-1 flex-col overflow-x-clip px-4 pb-safe-4 sm:min-h-0"
      >
        <DoorBar name={me?.nickname ?? null} onRules={show('rules')} />
        <m.div variants={SLAP} className="mx-auto w-fit">
          <Logo />
        </m.div>
        <Showcase open={open} />

        <nav aria-label="شلون تلعب" className="mt-auto flex flex-col pt-2">
          {inApp ? (
            <>
              <MenuKey title="العب ويّا ربعك" note="من 2 لـ 10، كل واحد بموبايله" art={<CardFan ids={[23, 73, 102]} className="w-28" />} onClick={show('friends')} />
              <div className="grid grid-cols-2 gap-3">
                <ModeTile title="ضد الكمبيوتر" note={soloNote} art={robot} onClick={show('solo')} />
                {tournaments ? (
                  <ModeTile title="بطولة الربع" note="دوري أو خروج المغلوب" art={<Emoji glyph="🏆" className="text-48 short:text-40" />} onClick={show('tournament')} />
                ) : (
                  <ModeTile title="شلون نلعب" note="تتعلمها بدقيقة" art={<Emoji glyph="📖" className="text-48 short:text-40" />} onClick={show('rules')} />
                )}
              </div>
            </>
          ) : (
            <MenuKey title="ضد الكمبيوتر" note={soloNote} art={robot} onClick={show('solo')} />
          )}
        </nav>
        {!inApp && <p className="pt-4 text-center text-13 text-chalk-soft">الغرف والبطولات تشتغل داخل تطبيق گعدة.</p>}
      </m.div>

      <AnimatePresence>
        {sheet === 'friends' && <FriendsSheet key="friends" onClose={close} />}
        {sheet === 'solo' && <SoloSheet key="solo" onClose={close} />}
        {sheet === 'tournament' && <TournamentSheet key="tournament" onClose={close} />}
        {sheet === 'rules' && <RulesSheet key="rules" onClose={close} />}
      </AnimatePresence>
    </>
  )
}

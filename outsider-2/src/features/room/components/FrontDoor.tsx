import { useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { useIntroOpen } from '@/features/intro/intro-store'
import { Crown, Magnifier, TeaTray } from '@/features/salfa/art'
import { DoorBar } from '@/features/salfa/door/DoorBar'
import { DoorTitle } from '@/features/salfa/door/DoorTitle'
import { FaceTrio } from '@/features/salfa/door/FaceTrio'
import { MenuKey } from '@/features/salfa/door/MenuKey'
import { ModeTile } from '@/features/salfa/door/ModeTile'
import { RISE, STAGGER } from '@/features/salfa/door/door-motion'
import { SetupSheet } from '@/features/salfa/door/SetupSheet'
import { WordShowcase } from '@/features/salfa/door/WordShowcase'
import { RulesSheet } from '@/features/salfa/sheets/RulesSheet'
import { useRealtime } from '@/lib/realtime/connection'
import { FriendsSheet } from './FriendsSheet'
import { TournamentSheet } from './TournamentSheet'

type DoorSheet = 'friends' | 'setup' | 'tournament' | 'rules'

/**
 * The game opened on its own, outside a room: a game's title screen, one screen with no scroll.
 * The logo over its ribbon, the game in one picture (four round the rug, one of them outside
 * the talk), then the ways in where the thumb is: one big key for a room with friends, and
 * tiles for the set-up and a league (the rules, in an app without tournaments). Each opens a
 * sheet. Outside گعدة the rooms are shut, so the big key is the rules.
 */
export function FrontDoor() {
  const { me, inApp, tournaments } = useRealtime()
  const open = useIntroOpen()
  const still = useReducedMotion()
  const [sheet, setSheet] = useState<DoorSheet | null>(null)
  const show = (s: DoorSheet) => () => {
    setSheet(s)
  }
  const close = () => {
    setSheet(null)
  }

  return (
    <>
      <m.div
        variants={STAGGER}
        initial={still ? false : 'out'}
        animate={open || still ? 'in' : 'out'}
        className="flex min-h-dvh flex-1 flex-col px-4 pt-safe-2 pb-safe-4 sm:min-h-0"
      >
        <DoorBar name={me?.nickname ?? null} onRules={show('rules')} />
        <DoorTitle />
        <WordShowcase open={open} />

        <nav aria-label="شلون تلعب" className="flex flex-col">
          {inApp ? (
            <>
              <MenuKey title="العب ويّا ربعك" note="من 3 لـ 12، كل واحد بموبايله" art={<FaceTrio />} onClick={show('friends')} />
              <div className="grid grid-cols-2 gap-3">
                <ModeTile title="رتّب الگعدة" note="السوالف، الأدوار، والأسئلة" art={<TeaTray className="size-full" />} onClick={show('setup')} />
                {tournaments ? (
                  <ModeTile title="دوري الشلة" note="كم جولة، واللقب لواحد" art={<Crown className="size-full" />} onClick={show('tournament')} />
                ) : (
                  <ModeTile title="شلون نلعب" note="تتعلمها بدقيقة" art={<Magnifier className="size-full" />} onClick={show('rules')} />
                )}
              </div>
            </>
          ) : (
            <MenuKey title="شلون نلعب" note="تتعلمها بدقيقة" art={<Magnifier className="size-22" />} onClick={show('rules')} />
          )}
        </nav>
        {!inApp && (
          <m.p variants={RISE} className="pt-4 text-center text-12 text-ink-faint">
            الغرف والبطولات تشتغل داخل تطبيق گعدة.
          </m.p>
        )}
      </m.div>

      <AnimatePresence>
        {sheet === 'friends' && <FriendsSheet key="friends" onClose={close} />}
        {sheet === 'setup' && <SetupSheet key="setup" onClose={close} />}
        {sheet === 'tournament' && <TournamentSheet key="tournament" onClose={close} />}
        {sheet === 'rules' && <RulesSheet key="rules" onClose={close} />}
      </AnimatePresence>
    </>
  )
}

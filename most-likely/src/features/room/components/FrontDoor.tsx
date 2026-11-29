import { useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { CardsSheet } from '@/features/door/CardsSheet'
import { DoorBar } from '@/features/door/DoorBar'
import { Emoji } from '@/features/door/Emoji'
import { FriendsSheet } from '@/features/door/FriendsSheet'
import { Logo } from '@/features/door/Logo'
import { MenuKey } from '@/features/door/MenuKey'
import { ModeTile } from '@/features/door/ModeTile'
import { RulesSheet } from '@/features/door/RulesSheet'
import { Showcase } from '@/features/door/Showcase'
import { TournamentSheet } from '@/features/door/TournamentSheet'
import { SLAP, STAGGER } from '@/features/door/door-motion'
import { useIntroOpen } from '@/features/intro/intro-store'
import { Crown } from '@/features/most-likely/art/Crown'
import { Spotlights } from '@/features/most-likely/art/Spotlights'
import { useShowOptions } from '@/features/most-likely/show-store'
import { useRealtime } from '@/lib/realtime/connection'

type DoorSheet = 'friends' | 'cards' | 'tournament' | 'rules'

/**
 * The game opened on its own, outside a room: a title screen on one screen,
 * no scroll, on the show's stage under swinging spotlights. A hello and the
 * rules' key, the sign, a card played out by itself, then the ways in where
 * the thumb is: one gold key for a room with friends, and tiles for how many
 * cards this phone's round plays and a league (the rules, in an app without
 * tournaments). Outside گعدة the rooms are shut, so the big key is the rules.
 * Each opens a sheet.
 */
export function FrontDoor() {
  const { me, inApp, tournaments } = useRealtime()
  const { cards } = useShowOptions()
  const open = useIntroOpen()
  const still = useReducedMotion()
  const [sheet, setSheet] = useState<DoorSheet | null>(null)
  const show = (s: DoorSheet) => () => {
    setSheet(s)
  }
  const close = () => {
    setSheet(null)
  }
  const book = <Emoji glyph="📖" className="text-48 short:text-40" />

  return (
    <>
      <Spotlights />
      <m.div
        variants={STAGGER}
        initial={still ? false : 'out'}
        animate={open || still ? 'in' : 'out'}
        className="relative flex min-h-dvh flex-1 flex-col overflow-x-clip px-4 pb-safe-4 sm:min-h-0"
      >
        <DoorBar name={me?.nickname ?? null} onRules={show('rules')} />
        <m.div variants={SLAP} className="mx-auto w-fit">
          <Logo />
        </m.div>
        <Showcase open={open} />

        <nav aria-label="شلون تلعب" className="mt-auto flex flex-col pt-2">
          {inApp ? (
            <>
              <MenuKey title="العب ويّا ربعك" note="من 3 لـ 16، كل واحد بموبايله" art={<Crown className="w-24 -rotate-6" />} onClick={show('friends')} />
              <div className="grid grid-cols-2 gap-3">
                <ModeTile title="كم بطاقة؟" note={cards === 0 ? 'لحد ما نشبع' : `${String(cards)} بطاقات بالجولة`} art={<Emoji glyph="🃏" className="text-48 short:text-40" />} onClick={show('cards')} />
                {tournaments ? (
                  <ModeTile title="دوري الربع" note="كم جولة بنفس الشلة" art={<Emoji glyph="🏆" className="text-48 short:text-40" />} onClick={show('tournament')} />
                ) : (
                  <ModeTile title="شلون نلعب" note="تتعلمها بدقيقة" art={book} onClick={show('rules')} />
                )}
              </div>
            </>
          ) : (
            <MenuKey title="شلون نلعب" note="البطاقة والتصويت والتاج بدقيقة" art={book} onClick={show('rules')} />
          )}
        </nav>
        {!inApp && <p className="pt-4 text-center text-13 text-chalk-soft">الغرف والبطولات تشتغل داخل تطبيق گعدة.</p>}
      </m.div>

      <AnimatePresence>
        {sheet === 'friends' && <FriendsSheet key="friends" onClose={close} />}
        {sheet === 'cards' && <CardsSheet key="cards" onClose={close} />}
        {sheet === 'tournament' && <TournamentSheet key="tournament" onClose={close} />}
        {sheet === 'rules' && <RulesSheet key="rules" onClose={close} />}
      </AnimatePresence>
    </>
  )
}

import { useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { CardFan } from '@/features/door/CardFan'
import { DoorBar } from '@/features/door/DoorBar'
import { Emoji } from '@/features/door/Emoji'
import { FriendsSheet } from '@/features/door/FriendsSheet'
import { Logo } from '@/features/door/Logo'
import { MenuKey } from '@/features/door/MenuKey'
import { ModeTile } from '@/features/door/ModeTile'
import { RolesSheet } from '@/features/door/RolesSheet'
import { RulesSheet } from '@/features/door/RulesSheet'
import { Showcase } from '@/features/door/Showcase'
import { TournamentSheet } from '@/features/door/TournamentSheet'
import { SLAP, STAGGER } from '@/features/door/door-motion'
import { useIntroOpen } from '@/features/intro/intro-store'
import { Moon } from '@/features/mafia/art/Moon'
import { Rain } from '@/features/mafia/art/Rain'
import { RolePortrait } from '@/features/mafia/art/RolePortrait'
import { Skyline } from '@/features/mafia/art/Skyline'
import { useMafiaOptions } from '@/features/mafia/mafia-store'
import { useRealtime } from '@/lib/realtime/connection'

type DoorSheet = 'friends' | 'roles' | 'tournament' | 'rules'

/**
 * The game opened on its own, outside a room: a title screen on one screen,
 * no scroll, in the rain over the city. A hello and the rules' key, the sign,
 * the deal turning its cards over by itself, then the ways in where the thumb
 * is: one lamp key for a room with friends, and tiles for the roles this phone
 * deals and a league (the rules, in an app without tournaments). Outside
 * گعدة the rooms are shut, so the big key is the rules. Each opens a sheet.
 */
export function FrontDoor() {
  const { me, inApp, tournaments } = useRealtime()
  const opts = useMafiaOptions()
  const open = useIntroOpen()
  const still = useReducedMotion()
  const [sheet, setSheet] = useState<DoorSheet | null>(null)
  const show = (s: DoorSheet) => () => {
    setSheet(s)
  }
  const close = () => {
    setSheet(null)
  }
  const dealt = opts.doctor && opts.detective ? 'طبيب ومحقق' : opts.doctor ? 'طبيب بس' : opts.detective ? 'محقق بس' : 'مافيا ومواطنين بس'
  const book = <Emoji glyph="📖" className="text-48 short:text-40" />

  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <Moon className="absolute inset-x-0 -top-4 mx-auto size-40 opacity-70" />
        <Skyline className="absolute inset-x-0 bottom-0 h-36 w-full opacity-80" />
        <Rain />
      </div>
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
              <MenuKey title="العب ويّا ربعك" note="من 5 لـ 16، كل واحد بموبايله" art={<CardFan cards={['back', 'mafia', 'back']} className="w-28" />} onClick={show('friends')} />
              <div className="grid grid-cols-2 gap-3">
                <ModeTile
                  title="الأدوار"
                  note={dealt}
                  art={
                    <span className="size-16 overflow-hidden rounded-full border-2 border-ink bg-detective short:size-13">
                      <RolePortrait role="detective" className="size-full" />
                    </span>
                  }
                  onClick={show('roles')}
                />
                {tournaments ? (
                  <ModeTile title="دوري الربع" note="كم جولة بنفس الشلة" art={<Emoji glyph="🏆" className="text-48 short:text-40" />} onClick={show('tournament')} />
                ) : (
                  <ModeTile title="شلون نلعب" note="تتعلمها بدقيقة" art={book} onClick={show('rules')} />
                )}
              </div>
            </>
          ) : (
            <MenuKey title="شلون نلعب" note="الأدوار والليل والنهار بدقيقة" art={book} onClick={show('rules')} />
          )}
        </nav>
        {!inApp && <p className="pt-4 text-center text-13 text-chalk-soft">الغرف والبطولات تشتغل داخل تطبيق گعدة.</p>}
      </m.div>

      <AnimatePresence>
        {sheet === 'friends' && <FriendsSheet key="friends" onClose={close} />}
        {sheet === 'roles' && <RolesSheet key="roles" onClose={close} />}
        {sheet === 'tournament' && <TournamentSheet key="tournament" onClose={close} />}
        {sheet === 'rules' && <RulesSheet key="rules" onClose={close} />}
      </AnimatePresence>
    </>
  )
}

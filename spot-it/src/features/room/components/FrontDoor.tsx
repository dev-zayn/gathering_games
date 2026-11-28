import { useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { DoorBar } from '@/features/door/DoorBar'
import { FriendsSheet } from '@/features/door/FriendsSheet'
import { MenuKey } from '@/features/door/MenuKey'
import { ModeTile } from '@/features/door/ModeTile'
import { RulesSheet } from '@/features/door/RulesSheet'
import { Logo } from '@/features/door/Logo'
import { Showcase } from '@/features/door/Showcase'
import { Emoji } from '@/features/door/Emoji'
import { TournamentSheet } from '@/features/door/TournamentSheet'
import { RISE, SLAP, STAGGER } from '@/features/door/door-motion'
import { useIntroOpen } from '@/features/intro/intro-store'
import { seconds } from '@/features/sprint/lib/format'
import { sprintBest } from '@/features/sprint/sprint-store'
import { usePersisted } from '@/lib/persisted-store'
import { useRealtime } from '@/lib/realtime/connection'

type DoorSheet = 'friends' | 'tournament' | 'rules'

/**
 * The game opened on its own, outside a room: a title screen on one screen,
 * no scroll. The marquee, the logo, the game in one picture (two cards and
 * the one symbol they share), then the ways in where the thumb is: one teal key
 * for a room with friends, and tiles for ضد الساعة on this phone and a league
 * (the rules, in an app without tournaments). Outside گعدة the rooms are shut,
 * so the big key is ضد الساعة.
 */
export function FrontDoor({ onSolo }: { onSolo: () => void }) {
  const { me, inApp, tournaments } = useRealtime()
  const { best } = usePersisted(sprintBest)
  const open = useIntroOpen()
  const still = useReducedMotion()
  const [sheet, setSheet] = useState<DoorSheet | null>(null)
  const show = (s: DoorSheet) => () => {
    setSheet(s)
  }
  const close = () => {
    setSheet(null)
  }
  const soloNote = best === null ? 'عشرين ورقة، وإنت والساعة' : `أحسن وقت إلك ${seconds(best)} ث`

  return (
    <>
      <m.div
        variants={STAGGER}
        initial={still ? false : 'out'}
        animate={open || still ? 'in' : 'out'}
        className="flex min-h-dvh flex-1 flex-col overflow-x-clip bg-background px-4 pb-safe-4 pixel-grid sm:min-h-0"
      >
        <DoorBar name={me?.nickname ?? null} onRules={show('rules')} />
        <m.div variants={SLAP} className="mx-auto w-fit pt-3 short:pt-1">
          <Logo live />
        </m.div>
        <Showcase open={open} />

        <nav aria-label="شلون تلعب" className="flex flex-col">
          {inApp ? (
            <>
              <MenuKey title="العب ويّا ربعك" note="من 2 لـ 8، كل واحد بموبايله" art={<Emoji glyph="☕" className="text-72" />} onClick={show('friends')} />
              <div className="grid grid-cols-2 gap-3">
                <ModeTile title="ضد الساعة" note={soloNote} art={<Emoji glyph="⏰" className="text-48 short:text-32" />} onClick={onSolo} />
                {tournaments ? (
                  <ModeTile title="بطولة الربع" note="دوري أو خروج المغلوب" art={<Emoji glyph="👑" className="text-48 short:text-32" />} onClick={show('tournament')} />
                ) : (
                  <ModeTile title="شلون نلعب" note="تتعلمها بدقيقة" art={<Emoji glyph="📖" className="text-48 short:text-32" />} onClick={show('rules')} />
                )}
              </div>
            </>
          ) : (
            <MenuKey title="ضد الساعة" note={soloNote} art={<Emoji glyph="⏰" className="text-48 short:text-32" />} onClick={onSolo} />
          )}
        </nav>
        {!inApp && (
          <m.p variants={RISE} className="pt-4 text-center text-13 text-ink-faint">
            الغرف والبطولات تشتغل داخل تطبيق گعدة.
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

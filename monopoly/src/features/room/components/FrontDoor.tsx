import { useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useIntroOpen } from '@/features/intro/intro-store'
import { CrownMark, DiceMark, RubberStamp } from '@/features/monopoly/art/props'
import { DoorBar } from '@/features/monopoly/door/DoorBar'
import { DoorTitle } from '@/features/monopoly/door/DoorTitle'
import { MenuKey } from '@/features/monopoly/door/MenuKey'
import { ModeTile } from '@/features/monopoly/door/ModeTile'
import { RISE, STAGGER } from '@/features/monopoly/door/door-motion'
import { SoloSheet } from '@/features/monopoly/door/SoloSheet'
import { TokenShowcase } from '@/features/monopoly/door/TokenShowcase'
import { TokenTrio } from '@/features/monopoly/door/TokenTrio'
import { RulesSheet } from '@/features/monopoly/sheets/RulesSheet'
import { hasSoloSave, resumeSolo, useRealtime } from '@/lib/realtime/connection'
import { FriendsSheet } from './FriendsSheet'
import { TournamentSheet } from './TournamentSheet'

type DoorSheet = 'solo' | 'friends' | 'tournament' | 'rules'

/**
 * The game opened on its own, outside a room: a game's title screen. The logo over the city at
 * night with the tokens taking turns on a pedestal, then the ways to play: carry on the last game,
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
  const solo = { title: 'ويّا الحاسبة', note: 'الحجّي وجماعته يستنونك', art: <DiceMark className="size-full" /> }

  return (
    <>
      <m.div
        variants={STAGGER}
        initial={still ? false : 'out'}
        animate={open || still ? 'in' : 'out'}
        className="flex min-h-dvh flex-1 flex-col px-4 pt-safe-2 pb-safe-4 sm:min-h-0"
      >
        <DoorBar
          name={me?.nickname ?? null}
          onRules={() => {
            setSheet('rules')
          }}
        />
        <DoorTitle />
        <TokenShowcase open={open} />

        <nav aria-label="شلون تلعب" className="flex flex-col">
          {saved && (
            <m.div variants={RISE} className="pt-4 short:pt-2">
              <Button
                variant="outline"
                onClick={resumeSolo}
                className="h-14 w-full rounded-sheet border-3 short:h-12 border-paper-ink jade-face font-decree text-22 font-normal text-paper-lit text-outline shadow-key active:translate-y-0.5 active:shadow-key-pressed"
              >
                <RotateCcw className="size-5.5" />
                كمّل لعبتك
              </Button>
            </m.div>
          )}
          {inApp ? (
            <>
              <MenuKey
                title="العب ويّا ربعك"
                note="من 2 لـ 8، كل واحد بموبايله"
                art={<TokenTrio />}
                onClick={() => {
                  setSheet('friends')
                }}
              />
              <div className="grid grid-cols-2 gap-3">
                <ModeTile
                  {...solo}
                  onClick={() => {
                    setSheet('solo')
                  }}
                />
                {tournaments ? (
                  <ModeTile
                    title="بطولة"
                    note="خروج المغلوب أو دوري"
                    art={<CrownMark className="size-full" />}
                    onClick={() => {
                      setSheet('tournament')
                    }}
                  />
                ) : (
                  <ModeTile
                    title="القواعد"
                    note="شلون تلعب طابو"
                    art={<RubberStamp className="size-full" />}
                    onClick={() => {
                      setSheet('rules')
                    }}
                  />
                )}
              </div>
            </>
          ) : (
            <MenuKey
              title="العب ويّا الحاسبة"
              note={solo.note}
              art={<DiceMark className="size-22" />}
              onClick={() => {
                setSheet('solo')
              }}
            />
          )}
        </nav>
        {!inApp && (
          <m.p variants={RISE} className="pt-4 text-center text-12 text-ink-faint">
            الغرف والبطولات تشتغل داخل تطبيق گعدة.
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

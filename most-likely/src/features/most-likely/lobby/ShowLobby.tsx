import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import { PLAYER_LIMITS } from '@shared/games'
import { Button } from '@/components/ui/button'
import { RulesSheet } from '@/features/door/RulesSheet'
import { StartBar } from '@/features/room/components/StartBar'
import { realtime } from '@/lib/realtime/connection'
import { showStore } from '../show-store'
import { CardsPicker } from './CardsPicker'

interface Props {
  isHost: boolean
  present: number
}

/** منو أكثر واحد؟'s setup in the room: how many cards the host's round plays, the rules for anyone new, the start. */
export function ShowLobby({ isHost, present }: Props) {
  const [rules, setRules] = useState(false)
  return (
    <>
      {isHost ? (
        <section className="flex flex-col gap-3 rounded-card border-2 border-ink bg-cream p-4 text-ink shadow-card">
          <h2 className="font-display text-24 leading-tight">كم بطاقة؟</h2>
          <CardsPicker />
        </section>
      ) : (
        <p className="text-center font-display text-20 leading-snug text-chalk-soft">صاحب الغرفة يختار كم بطاقة، وبعدين نبدأ الحلقة.</p>
      )}
      <Button
        variant="stage"
        className="self-center rounded-full"
        onClick={() => {
          setRules(true)
        }}
      >
        <BookOpen />
        شلون نلعب؟
      </Button>
      <StartBar
        isHost={isHost}
        present={present}
        min={PLAYER_LIMITS['most-likely'].min}
        onStart={() => {
          realtime.start(showStore.get())
        }}
      />
      <AnimatePresence>
        {rules && (
          <RulesSheet
            key="rules"
            onClose={() => {
              setRules(false)
            }}
          />
        )}
      </AnimatePresence>
    </>
  )
}

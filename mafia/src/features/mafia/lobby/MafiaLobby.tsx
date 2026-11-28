import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import { PLAYER_LIMITS } from '@shared/games'
import { Button } from '@/components/ui/button'
import { RulesSheet } from '@/features/door/RulesSheet'
import { StartBar } from '@/features/room/components/StartBar'
import { realtime } from '@/lib/realtime/connection'
import { mafiaStore, useMafiaOptions } from '../mafia-store'
import { CastLine } from './CastLine'
import { RolePicker } from './RolePicker'

interface Props {
  isHost: boolean
  present: number
}

/** المافيا's setup in the room: the host's special roles and the cast they make, the rules for anyone new, the deal. */
export function MafiaLobby({ isHost, present }: Props) {
  const opts = useMafiaOptions()
  const [rules, setRules] = useState(false)
  const enough = present >= PLAYER_LIMITS.mafia.min
  return (
    <>
      {isHost ? (
        <section className="flex flex-col gap-3 rounded-card border-2 border-ink newsprint p-4 text-ink shadow-paper">
          <h2 className="font-display text-24 leading-tight">الأدوار</h2>
          <RolePicker />
          {enough && <CastLine present={present} options={opts} />}
        </section>
      ) : (
        <p className="text-center font-display text-20 leading-snug text-chalk-soft">صاحب الغرفة يختار الأدوار ويوزّعها. كل واحد يشوف دوره بالسر.</p>
      )}
      <Button
        variant="night"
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
        min={PLAYER_LIMITS.mafia.min}
        onStart={() => {
          realtime.start(mafiaStore.get())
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

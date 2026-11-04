import { PLAYER_LIMITS } from '@shared/games'
import { StartBar } from '@/features/room/components/StartBar'
import { realtime } from '@/lib/realtime/connection'
import { optionsStore } from '../options-store'
import { CoupRules } from './CoupRules'
import { OptionsPicker } from './OptionsPicker'

interface Props {
  isHost: boolean
  present: number
}

/** The room's lobby: the host sets the court up; the others read how it goes. */
export function CoupLobby({ isHost, present }: Props) {
  const { min, max } = PLAYER_LIMITS.coup
  return (
    <>
      {isHost ? (
        <section className="flex flex-col gap-3 rounded-card border border-hairline bg-velvet p-4 shadow-slab">
          <h2 className="font-decree text-17 font-bold text-ink">البلاط</h2>
          <OptionsPicker />
        </section>
      ) : (
        <CoupRules />
      )}
      <StartBar
        isHost={isHost}
        present={present}
        min={min}
        max={max}
        onStart={() => {
          realtime.start(optionsStore.get())
        }}
      />
    </>
  )
}

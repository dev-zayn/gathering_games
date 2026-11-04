import { PLAYER_LIMITS } from '@shared/games'
import { Pennant } from '@/features/monopoly/art/props'
import { StartBar } from '@/features/room/components/StartBar'
import { realtime } from '@/lib/realtime/connection'
import { BotStepper } from './BotStepper'
import { MonopolyRules } from './MonopolyRules'
import { OptionsPicker } from './OptionsPicker'
import { patchOptions, useOptions } from './options-store'

interface Props {
  isHost: boolean
  /** Online players in the room. */
  present: number
  /** Computer players, if the host's set-up isn't this phone's. */
  bots?: number
}

/** The room's lobby: the host sets the table; the others read how it goes. */
export function MonopolyLobby({ isHost, present, bots }: Props) {
  const { min, max } = PLAYER_LIMITS.monopoly
  const options = useOptions()
  // Everyone at the table, computers included, fits the eight tokens.
  const room = Math.max(0, max - present)
  const seated = bots ?? (isHost ? Math.min(options.bots, room) : 0)
  return (
    <>
      {isHost ? (
        <section className="flex flex-col gap-3.5 rounded-card border-2 border-gold-deep palace-ground p-3.5 shadow-slab">
          <h2 className="flex items-center gap-2 font-decree text-22 leading-tight text-gold-lit">
            <Pennant color="#e3b23c" className="size-7" />
            رتّب اللعبة
          </h2>
          <OptionsPicker />
          <BotStepper
            value={seated}
            min={0}
            max={room}
            onChange={(n) => {
              patchOptions({ bots: n })
            }}
          />
        </section>
      ) : (
        <>
          <p className="animate-lay-down rounded-card paper-face p-3 text-center font-deed text-18 leading-snug font-bold shadow-court">صاحب الغرفة يرتّب اللعبة… راجع القواعد لحد ما تبدي</p>
          <MonopolyRules />
        </>
      )}
      <StartBar
        isHost={isHost}
        present={present}
        bots={seated}
        min={min}
        max={max}
        onStart={() => {
          realtime.start({ ...options, bots: seated })
        }}
      />
    </>
  )
}

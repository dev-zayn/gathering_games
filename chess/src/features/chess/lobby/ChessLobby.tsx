import { PLAYER_LIMITS } from '@shared/games'
import type { ChessOptions } from '@shared/protocol'
import { StartBar } from '@/features/room/components/StartBar'
import { realtime } from '@/lib/realtime/connection'
import { Lantern } from '../art/props'
import { ClockPicker } from './ClockPicker'
import { PickRow } from './PickRow'
import { patchSetup, roomOptions, useSetup } from './setup-store'

const WHITE: readonly { value: ChessOptions['white']; title: string; note: string }[] = [
  { value: 'host', title: 'أنا', note: 'صاحب الغرفة' },
  { value: 'random', title: 'قرعة', note: 'على الحظ' },
  { value: 'guest', title: 'الخصم', note: 'هو يبدي' },
]

/** The room's lobby: the host sets the clock and who plays white; the other waits for the pieces. */
export function ChessLobby({ isHost, present }: { isHost: boolean; present: number }) {
  const setup = useSetup()
  const { min, max } = PLAYER_LIMITS.chess
  return (
    <>
      {isHost ? (
        <section className="flex flex-col gap-3.5 rounded-card border-2 border-gold-deep wood-face p-3.5 shadow-slab">
          <h2 className="flex items-center gap-2 font-decree text-22 leading-tight text-gold-lit">
            <Lantern className="size-8" />
            رتّب الطاولة
          </h2>
          <ClockPicker
            value={setup.clock}
            onChange={(clock) => {
              patchSetup({ clock })
            }}
          />
          <PickRow<ChessOptions['white']>
            title="منو يلعب بالأبيض؟"
            note="الأبيض يبدي أول نقلة."
            columns="grid-cols-3"
            choices={WHITE}
            value={setup.white}
            onChange={(white) => {
              patchSetup({ white })
            }}
          />
        </section>
      ) : (
        <p className="animate-lay-down rounded-card paper-face p-3 text-center font-deed text-18 leading-snug shadow-court">صاحب الغرفة يرتّب الطاولة… لحظات وتنصف القطع</p>
      )}
      <StartBar
        isHost={isHost}
        present={present}
        min={min}
        max={max}
        onStart={() => {
          realtime.start(roomOptions(setup))
        }}
      />
    </>
  )
}

import { PLAYER_LIMITS } from '@shared/games'
import { StartBar } from '@/features/room/components/StartBar'
import { realtime } from '@/lib/realtime/connection'
import { CategoryPicker } from './CategoryPicker'
import { RulesList } from './RulesList'
import { SetupPanel } from './SetupPanel'
import { useSetup } from './setup-store'

interface Props {
  isHost: boolean
  /** Online players in the room. */
  present: number
}

/** The room's lobby: the host sets the table; the others read how it goes. */
export function SalfaLobby({ isHost, present }: Props) {
  const { min, max } = PLAYER_LIMITS.salfa
  const setup = useSetup()
  return (
    <>
      {isHost ? (
        <section className="flex flex-col gap-4 rounded-card border-[2.5px] border-ink paper-grain p-4 shadow-sticker">
          <h2 className="font-display text-24 leading-tight text-carpet">رتّب الگعدة</h2>
          <SetupPanel />
          <CategoryPicker />
        </section>
      ) : (
        <>
          <p className="animate-rise-in rounded-card border-[2.5px] border-ink bg-saffron-soft p-3 text-center font-display text-17 leading-snug text-ink shadow-sticker">
            صاحب الغرفة يرتّب الگعدة… اقرا القواعد لحد ما تبدي
          </p>
          <section className="rounded-card border-[2.5px] border-ink bg-paper px-4 py-1 shadow-sticker">
            <RulesList />
          </section>
        </>
      )}
      <StartBar
        isHost={isHost}
        present={present}
        min={min}
        max={max}
        disabled={setup.enabled.length === 0}
        onStart={() => {
          realtime.start(setup)
        }}
      />
    </>
  )
}

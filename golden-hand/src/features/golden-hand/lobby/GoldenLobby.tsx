import type { FloorCount } from '@shared/protocol'
import { StartBar } from '@/features/room/components/StartBar'
import { realtime } from '@/lib/realtime/connection'
import { Sunburst } from '../art/props'
import { PickRow } from './PickRow'
import { patchSetup, roomOptions, useSetup } from './setup-store'

const FLOORS: readonly { value: FloorCount; title: string; note: string }[] = [
  { value: 3, title: '3 طوابق', note: 'ربع ساعة' },
  { value: 5, title: '5 طوابق', note: 'نصف ساعة' },
  { value: 8, title: 'كل الطوابق', note: 'سهرة كاملة' },
]

/** The room's lobby: the host picks how far the race runs; the others wait for the road to open. */
export function GoldenLobby({ isHost, present }: { isHost: boolean; present: number }) {
  const setup = useSetup()
  return (
    <>
      {isHost ? (
        <section className="flex flex-col gap-3.5 rounded-card border-2 border-gold-deep wood-face p-3.5 shadow-slab">
          <h2 className="flex items-center gap-2 font-decree text-22 leading-tight text-gold-lit">
            <Sunburst className="size-8" />
            سباق إلى القمة
          </h2>
          <PickRow<FloorCount>
            title="إلى أين السباق؟"
            note="تلعبون جميعًا الأوراق نفسها بالترتيب نفسه، ومن يصل أبعد يفوز."
            columns="grid-cols-3"
            choices={FLOORS}
            value={setup.floors}
            onChange={(floors) => {
              patchSetup({ floors })
            }}
          />
        </section>
      ) : (
        <p className="animate-lay-down rounded-card paper-face p-3 text-center font-deed text-18 leading-snug shadow-court">صاحب الغرفة يختار طول السباق… لحظات ويبدأ</p>
      )}
      <StartBar
        isHost={isHost}
        present={present}
        min={2}
        max={8}
        onStart={() => {
          realtime.start(roomOptions(setup))
        }}
      />
    </>
  )
}

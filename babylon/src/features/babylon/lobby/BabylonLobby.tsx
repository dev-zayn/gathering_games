import type { GateCount } from '@shared/protocol'
import { StartBar } from '@/features/room/components/StartBar'
import { realtime } from '@/lib/realtime/connection'
import { Rosette } from '../art/props'
import { PickRow } from './PickRow'
import { patchSetup, roomOptions, useSetup } from './setup-store'

const GATES: readonly { value: GateCount; title: string; note: string }[] = [
  { value: 3, title: '3 بوابات', note: 'ربع ساعة' },
  { value: 5, title: '5 بوابات', note: 'نص ساعة' },
  { value: 8, title: 'كل بابل', note: 'سهرة كاملة' },
]

/** The room's lobby: the host picks how far the race runs; the others wait for the road to open. */
export function BabylonLobby({ isHost, present }: { isHost: boolean; present: number }) {
  const setup = useSetup()
  return (
    <>
      {isHost ? (
        <section className="flex flex-col gap-3.5 rounded-card border-2 border-gold-deep wood-face p-3.5 shadow-slab">
          <h2 className="flex items-center gap-2 font-decree text-22 leading-tight text-gold-lit">
            <Rosette className="size-8" />
            سباق لبابل
          </h2>
          <PickRow<GateCount>
            title="لوين السباق؟"
            note="كلكم تلعبون نفس الورق بنفس الترتيب. اللي يوصل أبعد يفوز."
            columns="grid-cols-3"
            choices={GATES}
            value={setup.gates}
            onChange={(gates) => {
              patchSetup({ gates })
            }}
          />
        </section>
      ) : (
        <p className="animate-lay-down rounded-card paper-face p-3 text-center font-deed text-18 leading-snug shadow-court">صاحب الغرفة يختار طول الطريق… لحظات وتنفتح البوابة</p>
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

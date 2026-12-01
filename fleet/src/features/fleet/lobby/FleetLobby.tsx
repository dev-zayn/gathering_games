import type { FleetOptions } from '@shared/protocol'
import type { Mode } from '@shared/fleet/types'
import { StartBar } from '@/features/room/components/StartBar'
import { realtime } from '@/lib/realtime/connection'
import { Emblem } from '../art/props'
import { PickRow } from './PickRow'
import { patchSetup, roomOptions, useSetup } from './setup-store'

const MODES: readonly { value: Mode; title: string; note: string }[] = [
  { value: 'classic', title: 'كلاسيكية', note: 'ضربة في كل دور' },
  { value: 'advanced', title: 'متقدمة', note: '3 ضربات وأسلحة خاصة' },
]

const FIRST: readonly { value: FleetOptions['first']; title: string; note: string }[] = [
  { value: 'host', title: 'أنا', note: 'صاحب الغرفة' },
  { value: 'random', title: 'قرعة', note: 'بالحظ' },
  { value: 'guest', title: 'الخصم', note: 'يبدأ هو' },
]

/** The room's lobby: the host picks the battle and who fires first; the other waits for orders. */
export function FleetLobby({ isHost, present }: { isHost: boolean; present: number }) {
  const setup = useSetup()
  return (
    <>
      {isHost ? (
        <section className="flex flex-col gap-3.5 rounded-card border-2 border-lapis-lit wood-face p-3.5 shadow-slab">
          <h2 className="flex items-center gap-2 font-decree text-22 leading-tight text-gold">
            <Emblem className="size-9" />
            أوامر المعركة
          </h2>
          <PickRow<Mode> title="نوع المعركة" columns="grid-cols-2" choices={MODES} value={setup.mode} onChange={(mode) => { patchSetup({ mode }) }} />
          <PickRow<FleetOptions['first']> title="من يطلق أولًا؟" columns="grid-cols-3" choices={FIRST} value={setup.first} onChange={(first) => { patchSetup({ first }) }} />
        </section>
      ) : (
        <p className="animate-lay-down rounded-card paper-face p-3 text-center font-deed text-18 leading-snug shadow-court">صاحب الغرفة يحدد أوامر المعركة… استعد</p>
      )}
      <StartBar isHost={isHost} present={present} min={2} max={2} onStart={() => { realtime.start(roomOptions(setup)) }} />
    </>
  )
}

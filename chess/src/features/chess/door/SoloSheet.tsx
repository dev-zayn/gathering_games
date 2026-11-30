import { Play } from 'lucide-react'
import { BOT_LEVELS } from '@shared/protocol'
import type { Side } from '@shared/chess/types'
import { Button } from '@/components/ui/button'
import { playSolo } from '@/lib/realtime/connection'
import { ClockPicker } from '../lobby/ClockPicker'
import { PickRow } from '../lobby/PickRow'
import { botOptions, patchSetup, useSetup } from '../lobby/setup-store'
import { SlabSheet } from '../sheets/SlabSheet'
import { LevelCard } from './LevelCard'

const SIDES: readonly { value: Side | 'random'; title: string; note: string }[] = [
  { value: 'w', title: 'أبيض', note: 'إنت تبدي' },
  { value: 'random', title: 'قرعة', note: 'على الحظ' },
  { value: 'b', title: 'أسود', note: 'هو يبدي' },
]

/** A game against the computer: who sits across the board, which side, the clock, and the key that sets the pieces out. */
export function SoloSheet({ onClose }: { onClose: () => void }) {
  const setup = useSetup()
  return (
    <SlabSheet
      title="ويّا الحاسبة"
      bare
      onClose={onClose}
      footer={
        <Button size="xl" className="w-full font-decree text-24" onClick={() => { playSolo(botOptions(setup)) }}>
          <Play />
          يلا نلعب
        </Button>
      }
    >
      <div className="flex flex-col gap-4">
        <section aria-label="منو يلعب وياك" className="grid grid-cols-3 gap-2">
          {BOT_LEVELS.map((level) => (
            <LevelCard key={level} level={level} on={setup.level === level} onPick={() => { patchSetup({ level }) }} />
          ))}
        </section>
        <PickRow<Side | 'random'> title="إنت بأي لون؟" columns="grid-cols-3" choices={SIDES} value={setup.side} onChange={(side) => { patchSetup({ side }) }} />
        <ClockPicker value={setup.soloClock} onChange={(soloClock) => { patchSetup({ soloClock }) }} />
      </div>
    </SlabSheet>
  )
}

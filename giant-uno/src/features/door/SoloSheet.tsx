import { Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BOT_COUNTS, SOLO_TARGETS, tableLine } from '@/features/giant-uno/data/setup-choices'
import { HousePicker } from '@/features/giant-uno/lobby/HousePicker'
import { TileChoice } from '@/features/giant-uno/lobby/TileChoice'
import { soloStore, useSoloSetup } from '@/features/giant-uno/solo-store'
import { soloPlay } from '@/lib/realtime/connection'
import type { SoloSetup } from '@/lib/solo/solo-table'
import { GameSheet } from './GameSheet'

/** Before a game against the computer: how many sit with you, one hand or to 200, and the blank cards' rule. */
export function SoloSheet({ onClose }: { onClose: () => void }) {
  const setup = useSoloSetup()
  const set = (patch: Partial<SoloSetup>) => {
    soloStore.set((o) => ({ ...o, ...patch }))
  }
  return (
    <GameSheet title="ضد الكمبيوتر" description="رتّب الطاولة وابدأ" onClose={onClose}>
      <div className="flex flex-col gap-4 pb-2">
        <div className="flex flex-col gap-1.5">
          <TileChoice
            title="كم لاعب كمبيوتر؟"
            value={setup.bots}
            choices={BOT_COUNTS}
            onChange={(bots) => {
              set({ bots })
            }}
          />
          <p className="text-13 text-ink-soft">{tableLine(setup.bots)}</p>
        </div>
        <TileChoice
          title="كم نلعب؟"
          value={setup.target}
          choices={SOLO_TARGETS}
          onChange={(target) => {
            if (target === 0 || target === 200) set({ target })
          }}
        />
        <HousePicker
          value={setup.house}
          onChange={(house) => {
            set({ house })
          }}
        />
        <p className="text-13 leading-relaxed text-ink-faint">اللي يخلّص ورقه ياخذ نقاط ورق الباقين. تفوز يد؟ نقاطها تنحسب إلك.</p>
        <Button
          size="xl"
          onClick={() => {
            onClose()
            soloPlay.start(setup)
          }}
        >
          <Play />
          يلا نلعب
        </Button>
      </div>
    </GameSheet>
  )
}

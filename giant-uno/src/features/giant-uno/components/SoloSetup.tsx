import { Bot, Play, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { soloPlay } from '@/lib/realtime/connection'
import type { SoloSetup as Setup } from '@/lib/solo/solo-table'
import { BOT_COUNTS, SOLO_TARGETS, tableLine } from '../data/setup-choices'
import { soloStore, useSoloSetup } from '../solo-store'
import { HousePicker } from './HousePicker'
import { TileChoice } from './TileChoice'

/** Before a game against the computer: how many sit with you, one hand or to 200, and the blank cards' rule. */
export function SoloSetup({ onBack }: { onBack: () => void }) {
  const setup = useSoloSetup()
  const set = (patch: Partial<Setup>) => {
    soloStore.set((o) => ({ ...o, ...patch }))
  }
  return (
    <section aria-labelledby="solo-setup" className="flex animate-rise-in flex-col gap-4 rounded-card border-2 border-neon bg-card p-4 shadow-pixel">
      <div className="flex items-center justify-between gap-2">
        <h2 id="solo-setup" className="flex items-center gap-2 font-display text-18 font-extrabold text-neon">
          <Bot aria-hidden className="size-5.5" />
          ضد الكمبيوتر
        </h2>
        <Button variant="ghost" size="icon" aria-label="رجوع" className="-my-2 -me-2" onClick={onBack}>
          <X />
        </Button>
      </div>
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
          soloPlay.start(setup)
        }}
      >
        <Play />
        يلا نلعب
      </Button>
    </section>
  )
}

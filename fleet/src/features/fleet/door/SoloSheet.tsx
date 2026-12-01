import { Swords } from 'lucide-react'
import { LEVEL_NAMES } from '@shared/fleet'
import { BOT_LEVELS, type BotLevel } from '@shared/protocol'
import type { Mode } from '@shared/fleet/types'
import { Button } from '@/components/ui/button'
import { playSolo } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { OfficerArt } from '../art/officers'
import { PickRow } from '../lobby/PickRow'
import { patchSetup, soloOptions, useSetup } from '../lobby/setup-store'
import { SlabSheet } from '../sheets/SlabSheet'

const NOTES: Record<BotLevel, string> = { easy: 'يطلق عشوائيًا', medium: 'يطارد إصاباته', hard: 'يحسب كل احتمال' }

const MODES: readonly { value: Mode; title: string; note: string }[] = [
  { value: 'classic', title: 'كلاسيكية', note: 'ضربة في كل دور' },
  { value: 'advanced', title: 'متقدمة', note: '3 ضربات وأسلحة خاصة' },
]

/** Against the computer: one of its three officers, and the kind of battle. */
export function SoloSheet({ onClose }: { onClose: () => void }) {
  const setup = useSetup()
  return (
    <SlabSheet
      title="ضد الكمبيوتر"
      bare
      onClose={onClose}
      footer={
        <Button size="xl" className="w-full font-decree text-22" onClick={() => { playSolo(soloOptions(setup)) }}>
          <Swords />
          إلى المعركة
        </Button>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-3 gap-2">
          {BOT_LEVELS.map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={setup.level === l}
              onClick={() => { patchSetup({ level: l }) }}
              className={cn('flex cursor-pointer flex-col items-center gap-1 rounded-card border-2 wood-face p-2 shadow-key', setup.level === l ? 'border-gold' : 'border-lapis')}
            >
              <OfficerArt level={l} className="size-16" />
              <span className="font-decree text-16 text-ink">{LEVEL_NAMES[l]}</span>
              <span className="text-10 text-ink-soft">{NOTES[l]}</span>
            </button>
          ))}
        </div>
        <PickRow<Mode> title="نوع المعركة" columns="grid-cols-2" choices={MODES} value={setup.soloMode} onChange={(soloMode) => { patchSetup({ soloMode }) }} />
      </div>
    </SlabSheet>
  )
}

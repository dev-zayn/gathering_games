import { useState } from 'react'
import { ChevronDown, Play } from 'lucide-react'
import { PLAYER_LIMITS } from '@shared/games'
import { Button } from '@/components/ui/button'
import { playSolo } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { OptionsPicker } from '../lobby/OptionsPicker'
import { optionsSummary } from '../lobby/options-summary'
import { patchOptions, useOptions } from '../lobby/options-store'
import { SlabSheet } from '../sheets/SlabSheet'
import { SeatPicker } from './SeatPicker'

/** A game against the computer: who sits at the table, the rules folded under one row, and the key that deals. */
export function SoloSheet({ onClose }: { onClose: () => void }) {
  const options = useOptions()
  const [rules, setRules] = useState(false)
  const bots = Math.min(PLAYER_LIMITS.monopoly.max - 1, Math.max(1, options.bots))
  return (
    <SlabSheet
      title="ويّا الحاسبة"
      bare
      onClose={onClose}
      footer={
        <Button
          size="xl"
          className="w-full font-decree text-24 font-normal"
          onClick={() => {
            playSolo({ ...options, bots })
          }}
        >
          <Play />
          يلا نلعب
        </Button>
      }
    >
      <div className="flex flex-col gap-5">
        <SeatPicker
          bots={bots}
          onChange={(n) => {
            patchOptions({ bots: n })
          }}
        />
        <div className="flex flex-col gap-3.5">
          <Button
            variant="outline"
            aria-expanded={rules}
            onClick={() => {
              setRules(!rules)
            }}
            className="h-auto min-h-14 w-full justify-between gap-3 rounded-button border-2 px-3.5 py-2 text-start whitespace-normal"
          >
            <span className="flex min-w-0 flex-col">
              <span className="font-decree text-17 leading-tight font-normal text-ink">قواعد اللعبة</span>
              <span className="text-12 leading-snug font-medium text-ink-soft">{optionsSummary(options)}</span>
            </span>
            <ChevronDown className={cn('text-gold-lit transition-transform', rules && 'rotate-180')} />
          </Button>
          {rules && <OptionsPicker />}
        </div>
      </div>
    </SlabSheet>
  )
}

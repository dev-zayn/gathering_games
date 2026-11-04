import { useState } from 'react'
import { Bot, ChevronDown, Play, RotateCcw } from 'lucide-react'
import { PLAYER_LIMITS } from '@shared/games'
import { Button } from '@/components/ui/button'
import { hasSoloSave, playSolo, resumeSolo } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { BotStepper } from './BotStepper'
import { OptionsPicker } from './OptionsPicker'
import { patchOptions, useOptions } from './options-store'

/** On the front door: a game against the computer, with the same quick options, and the last one to carry on. */
export function SoloDoor() {
  const options = useOptions()
  const [open, setOpen] = useState(false)
  const [saved] = useState(hasSoloSave)
  const bots = Math.max(1, options.bots)
  return (
    <section aria-labelledby="solo-door" className="flex flex-col gap-3 rounded-card border-2 border-gold-deep palace-ground p-3.5 shadow-slab">
      <h2 id="solo-door" className="flex items-center gap-2 font-decree text-20 leading-tight text-gold-lit">
        <Bot aria-hidden className="size-6" />
        العب ويّا الحاسبة
      </h2>
      {saved && (
        <Button
          size="lg"
          variant="outline"
          className="w-full font-decree text-18 font-normal shadow-key"
          onClick={() => {
            resumeSolo()
          }}
        >
          <RotateCcw />
          كمّل لعبتك
        </Button>
      )}
      <BotStepper
        value={bots}
        min={1}
        max={PLAYER_LIMITS.monopoly.max - 1}
        onChange={(n) => {
          patchOptions({ bots: n })
        }}
      />
      <Button
        variant="ghost"
        size="sm"
        aria-expanded={open}
        className="self-start px-1 text-13"
        onClick={() => {
          setOpen(!open)
        }}
      >
        <ChevronDown className={cn('transition-transform', open && 'rotate-180')} />
        القواعد والطول
      </Button>
      {open && <OptionsPicker />}
      <Button
        size="xl"
        className="w-full font-decree text-22 font-normal"
        onClick={() => {
          playSolo({ ...options, bots })
        }}
      >
        <Play />
        يلا نلعب
      </Button>
    </section>
  )
}

import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import type { SalfaView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { nameFor } from '../lib/players'
import { DockFrame } from './DockFrame'

interface Props {
  view: SalfaView
  me: string
}

/** The last chance: the one outside the talk picks the word from eight; everyone else sweats with the same eight. */
export function GuessPanel({ view, me }: Props) {
  const [pick, setPick] = useState<string | null>(null)
  const mine = view.can.guess
  return (
    <DockFrame>
      <h2 className="font-display text-20 leading-tight text-ink">
        {mine ? 'شنو السالفة؟' : `${nameFor(view, view.outsider, me)} يحزر السالفة…`}
      </h2>
      <div className="grid grid-cols-2 gap-2">
        {view.choices.map((w) => (
          <Button
            key={w}
            variant="outline"
            size="default"
            aria-pressed={pick === w}
            disabled={!mine}
            className="h-12 font-display text-16 disabled:opacity-100"
            onClick={() => {
              setPick(w)
            }}
          >
            <span dir="auto" className="truncate">
              {w}
            </span>
          </Button>
        ))}
      </div>
      {mine && (
        <Button size="lg" variant="mint" disabled={!pick} onClick={() => { if (pick) realtime.act({ type: 'guess', word: pick }) }}>
          <Sparkles />
          {pick ? `هي «${pick}»!` : 'اختار وحدة'}
        </Button>
      )}
    </DockFrame>
  )
}

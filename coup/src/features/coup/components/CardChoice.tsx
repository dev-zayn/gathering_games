import { useState } from 'react'
import { Check } from 'lucide-react'
import type { CoupCard } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CourtCard } from './CourtCard'

interface Props {
  title: string
  note?: string
  cards: CoupCard[]
  /** How many to pick. */
  pick: number
  /** The cards picked to begin with: an exchange starts from the hand held. */
  start?: number[]
  confirm: string
  /** A loss is crimson; a choice of what to keep is gold. */
  tone: 'crimson' | 'gold'
  onConfirm: (ids: number[]) => void
}

/** A choice of court cards laid out face up: tap to pick (the oldest pick drops when one too many), then confirm. */
export function CardChoice({ title, note, cards, pick, start = [], confirm, tone, onConfirm }: Props) {
  const [picked, setPicked] = useState<number[]>(() => start.filter((id) => cards.some((c) => c.id === id)).slice(0, pick))
  const toggle = (id: number) => {
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id].slice(-pick)))
  }
  return (
    <div className="flex animate-lay-down flex-col gap-3">
      <div className="flex flex-col items-center gap-0.5 text-center">
        <p className={cn('text-17 font-bold', tone === 'crimson' ? 'text-crimson-lit' : 'text-gold-lit')}>{title}</p>
        {note && <p className="text-12 text-ink-faint">{note}</p>}
      </div>
      <div className="flex flex-wrap justify-center gap-2.5">
        {cards.map((c, i) => {
          const on = picked.includes(c.id)
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => {
                toggle(c.id)
              }}
              style={{ animationDelay: `${String(i * 70)}ms` }}
              className={cn(
                'relative animate-rise-in rounded-court outline-none transition-transform duration-200 focus-visible:ring-3 focus-visible:ring-ring/50',
                on ? '-translate-y-2' : 'opacity-75',
              )}
            >
              <CourtCard role={c.role} className={cn(on && (tone === 'crimson' ? 'ring-3 ring-crimson-lit' : 'ring-3 ring-gold-lit'))} />
              {on && (
                <span className={cn('absolute -top-2 -end-2 grid size-6 place-items-center rounded-full shadow-key', tone === 'crimson' ? 'crimson-face text-white' : 'gold-face text-gold-ink')}>
                  <Check aria-hidden className="size-4" strokeWidth={3} />
                </span>
              )}
            </button>
          )
        })}
      </div>
      <Button
        variant={tone === 'crimson' ? 'crimson' : 'default'}
        size="lg"
        disabled={picked.length !== pick}
        onClick={() => {
          onConfirm(picked)
        }}
      >
        {confirm}
      </Button>
    </div>
  )
}

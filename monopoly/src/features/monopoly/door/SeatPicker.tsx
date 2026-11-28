import { m, useReducedMotion } from 'framer-motion'
import { Bot, Minus, Plus, User } from 'lucide-react'
import { PLAYER_LIMITS } from '@shared/games'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { BOT_NAMES } from '../data/bots'

const SEATS = PLAYER_LIMITS.monopoly.max

interface Props {
  bots: number
  onChange: (next: number) => void
}

/**
 * The table's eight seats: this player in the first, the computer players after, the rest free.
 * Tap a free seat to sit the computer down up to it, a computer's seat to stand it and those after it up.
 */
export function SeatPicker({ bots, onChange }: Props) {
  const still = useReducedMotion()
  const set = (n: number) => {
    onChange(Math.min(SEATS - 1, Math.max(1, n)))
  }
  return (
    <section aria-labelledby="seats-title" className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3 id="seats-title" className="font-decree text-20 leading-tight text-ink">
          مين يگعد وياك؟
        </h3>
        <div dir="ltr" className="flex items-center gap-1">
          <Button size="icon" aria-label="حاسبة أقل" className="rounded-full" disabled={bots <= 1} onClick={() => { set(bots - 1) }}>
            <Minus />
          </Button>
          <span aria-live="polite" className="w-9 text-center font-decree text-28 leading-none text-gold-lit">
            {bots}
          </span>
          <Button size="icon" aria-label="حاسبة أكثر" className="rounded-full" disabled={bots >= SEATS - 1} onClick={() => { set(bots + 1) }}>
            <Plus />
          </Button>
        </div>
      </div>
      <ul className="grid grid-cols-4 gap-x-2 gap-y-3">
        {Array.from({ length: SEATS }, (_, seat) => {
          const name = seat === 0 ? 'إنت' : (BOT_NAMES[seat - 1] ?? '')
          const taken = seat <= bots
          return (
            <li key={seat}>
              <button
                type="button"
                disabled={seat === 0}
                aria-label={seat === 0 ? 'إنت' : taken ? `گوّم ${name}` : `گعّد ${name}`}
                onClick={() => {
                  set(taken ? seat - 1 : seat)
                }}
                className="flex w-full flex-col items-center gap-1 rounded-control py-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <m.span
                  key={taken ? 'on' : 'off'}
                  initial={still ? false : { scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 520, damping: 18 }}
                  className={cn(
                    'grid size-13 place-items-center rounded-full',
                    seat === 0 && 'border-3 border-paper-ink gold-face text-gold-ink shadow-key',
                    seat > 0 && taken && 'border-2 border-gold-deep bg-velvet-raised text-gold-lit shadow-key',
                    !taken && 'border-2 border-dashed border-hairline-strong text-ink-faint',
                  )}
                >
                  {seat === 0 ? <User className="size-6" /> : taken ? <Bot className="size-6" /> : <Plus className="size-5" />}
                </m.span>
                <span className={cn('max-w-full truncate text-12 font-semibold', taken ? 'text-ink' : 'text-ink-faint')}>{taken ? name : 'فاضي'}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

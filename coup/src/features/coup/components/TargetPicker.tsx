import { ChevronRight } from 'lucide-react'
import { ACTION_NAMES } from '@shared/data/names'
import type { CoupAction, CoupView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CoinCount } from './CoinCount'

interface Props {
  view: CoupView
  action: CoupAction
  onTarget: (id: string) => void
  onBack: () => void
}

/** «على منو؟»: the players still in, each a key with their purse and cards left; a steal skips empty purses. */
export function TargetPicker({ view, action, onTarget, onBack }: Props) {
  const rivals = view.seats.filter((s) => !s.you && !s.out && (action !== 'steal' || s.coins > 0))
  return (
    <div className="flex animate-lay-down flex-col gap-2.5">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" aria-label="رجوع" onClick={onBack}>
          <ChevronRight />
        </Button>
        <p className="text-17 font-bold text-ink">{`${ACTION_NAMES[action]}: على منو؟`}</p>
      </div>
      <div className={cn('grid gap-2', rivals.length > 2 ? 'grid-cols-2' : 'grid-cols-1')}>
        {rivals.map((s) => (
          <Button
            key={s.id}
            variant={action === 'coup' || action === 'assassinate' ? 'crimson' : 'outline'}
            size="lg"
            className="justify-between"
            onClick={() => {
              onTarget(s.id)
            }}
          >
            <span className="truncate">{s.name}</span>
            <span className="flex items-center gap-2">
              <span className="text-12 opacity-80">{s.hidden === 1 ? 'ورقة' : 'ورقتين'}</span>
              <CoinCount coins={s.coins} />
            </span>
          </Button>
        ))}
      </div>
    </div>
  )
}

import type { PlayerView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { Crown } from '../art'
import { Face } from '../art/faces/Face'

const STEPS = [
  { place: 1, h: 'h-28', bg: 'bg-saffron', order: 'order-2', face: 'size-24' },
  { place: 2, h: 'h-20', bg: 'bg-sky', order: 'order-1', face: 'size-20' },
  { place: 3, h: 'h-14', bg: 'bg-olive', order: 'order-3', face: 'size-18' },
] as const

/** The top three on paper steps, the winner crowned in the middle. */
export function Podium({ ranked, me }: { ranked: PlayerView[]; me: string }) {
  return (
    <div dir="ltr" className="flex items-end justify-center gap-2">
      {STEPS.map((s, i) => {
        const p = ranked[i]
        if (!p) return null
        return (
          <div key={p.id} className={cn('flex w-28 flex-col items-center', s.order)}>
            <div className="relative">
              {s.place === 1 && <Crown className="absolute -top-9 left-1/2 w-14 -translate-x-1/2 animate-crown" />}
              <span className={cn('block overflow-hidden rounded-full border-[3px] border-ink bg-paper shadow-sticker', s.face)}>
                <Face look={p.look} mood={s.place === 1 ? 'happy' : 'calm'} className={cn('size-full', s.place === 1 && 'live')} />
              </span>
            </div>
            <span dir="auto" className="mt-1 max-w-full truncate text-14 font-bold text-ink">
              {p.id === me ? 'إنت' : p.name}
            </span>
            <div className={cn('mt-1 flex w-full flex-col items-center justify-start rounded-t-card border-[2.5px] border-b-0 border-ink pt-1.5', s.h, s.bg)}>
              <span className="font-display text-28 leading-none text-ink">{p.score}</span>
              <span className="font-display text-13 text-ink/70">{s.place}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

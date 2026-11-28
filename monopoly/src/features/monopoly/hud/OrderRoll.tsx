import type { MonoEvent, MonopolyView } from '@shared/protocol'
import { useBusy } from '@/features/monopoly/fx/busy-store'
import { realtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { OrderRow } from './OrderRow'
import { PaperEdge } from './PaperEdge'
import { RollKey } from './RollKey'
import { lineWords } from './lib/words'

/** Twice this many and the rows fold into two columns. */
const ONE_COLUMN = 4

function lastOf(view: MonopolyView, kinds: readonly MonoEvent['k'][]): MonoEvent | null {
  for (let i = view.log.length - 1; i >= 0; i--) {
    const e = view.log[i]?.e
    if (e && kinds.includes(e.k)) return e
  }
  return null
}

/** Who goes first: everyone's chip and dice over the board's lower part, the roll key on your phone, ties told. */
export function OrderRoll({ view, me, now }: { view: MonopolyView; me: string; now: number }) {
  const busy = useBusy(view)
  if (view.phase !== 'order') return null
  const last = lastOf(view, ['orderRoll', 'orderTie'])
  const rollingWho = busy && last?.k === 'orderRoll' ? last.who : null
  const tie = !busy && last?.k === 'orderTie' ? lineWords(last, me, view) : null
  const sums = view.players.flatMap((p) => {
    const d = view.orderRolls[p.id]
    return d && p.id !== rollingWho ? [d[0] + d[1]] : []
  })
  const high = sums.length > 0 ? Math.max(...sums) : -1
  const key = !busy && view.can.orderRoll
  return (
    <section aria-label="منو يبدي" className="pointer-events-auto fixed inset-x-0 bottom-0 z-40 mx-auto flex max-w-md flex-col">
      {key && (
        <div className="flex justify-center pb-2">
          <RollKey
            now={now}
            onRoll={() => {
              realtime.act({ type: 'orderRoll' })
            }}
          />
        </div>
      )}
      <PaperEdge />
      <p className="paper-face -mt-px px-3 pb-1 text-center font-deed text-16 font-bold">{tie ?? 'منو يبدي؟ أعلى رمية تلعب أول'}</p>
      <ol className={cn('palace-ground grid gap-1 border-t-2 border-gold-deep px-2 pt-2 pb-safe-3', view.players.length > ONE_COLUMN && 'grid-cols-2')}>
        {view.players.map((p) => {
          const dice = view.orderRolls[p.id] ?? null
          return <OrderRow key={p.id} player={p} dice={dice} rolling={p.id === rollingWho} top={dice !== null && dice[0] + dice[1] === high} dense={view.players.length > ONE_COLUMN} />
        })}
      </ol>
    </section>
  )
}

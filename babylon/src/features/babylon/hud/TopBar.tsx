import { Menu } from 'lucide-react'
import type { BabylonView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { Coin } from '../art/props'
import { sheets } from '../sheets/sheets-store'
import { Counter } from '../table/Counter'

const ROUND = 'size-10 rounded-full border-2 border-gold-deep wood-face text-gold-lit shadow-key active:translate-y-0.5 active:shadow-key-pressed'

/** The run's top edge: the menu, the race (in a room), and the silver in the purse. */
export function TopBar({ view }: { view: BabylonView }) {
  const run = view.run
  const me = view.racers.find((r) => r.id === view.you)
  const race = view.racers.length > 1
  return (
    <div className="flex min-h-11 items-center gap-2">
      <Button variant="outline" size="icon" aria-label="القائمة" className={ROUND} onClick={() => { sheets.open({ kind: 'more' }) }}>
        <Menu />
      </Button>
      {race && me && (
        <Button
          variant="outline"
          onClick={() => {
            sheets.open({ kind: 'race' })
          }}
          className="h-9 rounded-full border-2 border-gold-deep wood-face px-3 text-14 font-bold text-gold-lit shadow-key"
        >
          {`المركز ${String(me.rank)} من ${String(view.racers.length)}`}
        </Button>
      )}
      <span className="flex-1" />
      {run && (
        <p aria-label="الفضة" className="flex items-center gap-1.5 rounded-full border-2 border-silver-deep bg-lapis-deep/80 py-0.5 ps-1 pe-3 shadow-slab">
          <Coin className="size-7" />
          <Counter value={run.silver} ms={400} className="font-num text-18 font-bold text-silver" />
        </p>
      )}
    </div>
  )
}

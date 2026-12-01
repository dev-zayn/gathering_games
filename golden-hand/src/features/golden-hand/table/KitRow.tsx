import type { RunView } from '@shared/protocol'
import { ItemArt } from '../art/items'
import { sheets } from '../sheets/sheets-store'
import { CharmSlot } from './CharmSlot'

const CHARM_SLOTS = 5
const ITEM_SLOTS = 2

/** The player's string of charms (five places) and the two items held, each a tap from its sheet. */
export function KitRow({ run }: { run: RunView }) {
  const asleep = run.stage === 'trial' ? run.asleep : null
  return (
    <section aria-label="أوسمتك" className="flex items-stretch gap-2">
      <div className="flex min-w-0 flex-[5] items-center gap-1 rounded-card border border-hairline bg-lapis-deep/60 p-1">
        {run.charms.map((s) => (
          <CharmSlot key={s.uid} charm={s} asleep={asleep === s.uid} />
        ))}
        {Array.from({ length: Math.max(0, CHARM_SLOTS - run.charms.length) }, (_, i) => (
          <span key={`free-${String(i)}`} className="aspect-square min-w-0 flex-1 rounded-control border border-dashed border-hairline-strong" />
        ))}
      </div>
      <div className="flex flex-[2] items-center gap-1 rounded-card border border-hairline bg-clay-deep/30 p-1">
        {run.items.map((it) => (
          <button
            key={it.uid}
            type="button"
            aria-label="غرض"
            onClick={() => {
              sheets.open({ kind: 'item', uid: it.uid })
            }}
            className="flex aspect-square min-w-0 flex-1 cursor-pointer items-center justify-center"
          >
            <ItemArt id={it.id} className="size-full max-w-14" />
          </button>
        ))}
        {Array.from({ length: Math.max(0, ITEM_SLOTS - run.items.length) }, (_, i) => (
          <span key={`free-${String(i)}`} className="aspect-square min-w-0 flex-1 rounded-control border border-dashed border-hairline-strong" />
        ))}
      </div>
    </section>
  )
}

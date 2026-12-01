import type { CSSProperties } from 'react'
import { cellsOf, colOf, rowOf } from '@shared/fleet'
import { SIZE, UNIT_LENGTH, type Layout, type UnitId } from '@shared/fleet/types'
import { UnitArt } from '../art/units'

const pct = (n: number) => `${String((n / SIZE) * 100)}%`

interface Props {
  layout: Layout
  tone: 'friend' | 'foe' | 'wreck'
  /** Crafts drawn as wrecks whatever the tone. */
  sunk?: readonly UnitId[]
  /** The craft being moved: lifted and outlined. */
  selected?: UnitId | null
  /** Only these crafts (a partial reveal); all when absent. */
  only?: readonly UnitId[]
}

/**
 * The crafts over a 9 × 9 grid, each laid across its cells. A craft's art lies
 * horizontally, nose to the right; a vertical craft is the same art turned a quarter
 * about its top-left corner, so it runs down its column.
 */
export function UnitLayer({ layout, tone, sunk = [], selected = null, only }: Props) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {layout.map((p) => {
        if (only && !only.includes(p.unit)) return null
        if (cellsOf(p).length === 0) return null
        const len = UNIT_LENGTH[p.unit]
        const box: CSSProperties = {
          left: pct(colOf(p.cell)),
          top: pct(rowOf(p.cell)),
          width: pct(p.dir === 'h' ? len : 1),
          height: pct(p.dir === 'h' ? 1 : len),
        }
        const art = sunk.includes(p.unit) ? 'wreck' : tone
        return (
          <div key={p.unit} className="absolute" style={box}>
            <div
              className={selected === p.unit ? 'absolute top-0 left-0 drop-shadow-[0_0_6px_rgb(240_194_50/0.9)]' : 'absolute top-0 left-0'}
              style={
                p.dir === 'h'
                  ? { width: '100%', height: '100%' }
                  : { width: `${String(len * 100)}%`, aspectRatio: `${String(len)} / 1`, transformOrigin: '0 0', transform: 'rotate(90deg) translateY(-100%)' }
              }
            >
              <UnitArt unit={p.unit} tone={art} className="size-full" />
            </div>
          </div>
        )
      })}
    </div>
  )
}

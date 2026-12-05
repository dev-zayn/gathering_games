import type { Spot } from '@shared/domino'
import { Tile } from '../art'
import { boxPx } from './camera'

/** Where a lifted tile would lie on one end: a faint tile in a dashed amber outline; a tap lays it there. */
export function Ghost({ spot, label, onPick }: { spot: Spot; label: string; onPick: () => void }) {
  const box = boxPx(spot)
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onPick}
      className="pointer-events-auto absolute animate-breathe rounded-[7px] outline-2 outline-offset-2 outline-gold outline-dashed"
      style={{ left: box.left - 6, top: box.top - 6, width: box.width + 12, height: box.height + 12, padding: 6 }}
    >
      <Tile a={spot.a} b={spot.b} vertical={spot.vertical} className="size-full opacity-60" />
    </button>
  )
}

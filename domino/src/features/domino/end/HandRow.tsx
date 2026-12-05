import type { Tile as TileT } from '@shared/domino'
import { Tile } from '../art'

/** A hand as it ended, its tiles lying small in a row. */
export function HandRow({ tiles }: { tiles: readonly TileT[] }) {
  if (tiles.length === 0) return <span className="text-12 font-semibold text-turquoise-lit">خالية</span>
  return (
    <span dir="ltr" className="flex flex-wrap gap-0.5">
      {tiles.map((t) => (
        <Tile key={`${String(t[0])}${String(t[1])}`} a={t[0]} b={t[1]} className="h-3.5 w-7" />
      ))}
    </span>
  )
}

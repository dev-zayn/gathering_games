import { Coin } from '@/features/monopoly/art/props'
import { Landmark } from '@/features/monopoly/art/landmarks'
import { cn } from '@/lib/utils'
import { BOARD, GROUPS } from '@shared/data/board'
import { turned } from './lib/css'
import { TileCorner } from './TileCorner'
import { tileRect, tileCenter, TILE_W, TILE_D } from './geometry'

const BANDS: Readonly<Record<string, string>> = {
  station: 'st-band-station',
  utility: 'st-band-utility',
  chest: 'st-band-chest',
  chance: 'st-band-chance',
  tax: 'st-band-tax',
}

/** One space of the board: paper, a colour band towards the middle, its picture, name and price. */
export function TileFace({ index }: { index: number }) {
  const space = BOARD[index]
  if (!space) return null
  const r = tileRect(index)
  if (r.corner) return <TileCorner index={index} />
  const c = tileCenter(index)
  const street = space.kind === 'street'
  const price = 'price' in space ? space.price : null
  const amount = space.kind === 'tax' ? space.amount : null
  return (
    <div data-tile={index} className="st-tile paper-face" style={{ left: c.x - TILE_W / 2, top: c.y - TILE_D / 2, transform: turned(r.rot) }}>
      <div className={cn('st-band', street ? 'st-band-street' : BANDS[space.kind])} style={street ? { backgroundColor: GROUPS[space.group].color } : undefined} />
      <p dir="rtl" className={cn('st-name font-deed font-bold', space.name.length > 10 ? 'text-13' : 'text-14')}>
        {space.name}
      </p>
      <Landmark id={space.art} className="st-tile-art" />
      {price !== null && (
        <p dir="ltr" className="st-price font-decree text-13">
          <Coin className="st-price-coin" />
          {price}
        </p>
      )}
      {amount !== null && amount !== undefined && (
        <p dir="ltr" className="st-price st-price-tax font-decree text-13">
          <Coin className="st-price-coin" />
          {amount}
        </p>
      )}
    </div>
  )
}

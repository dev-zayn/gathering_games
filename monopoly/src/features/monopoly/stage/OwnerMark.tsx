import { cn } from '@/lib/utils'
import { CORNER, TILE_D, TILE_W, tileCenter, tileRect } from './geometry'
import { turned } from './lib/css'
import { MortgageMark } from './MortgageMark'
import { useFresh } from './use-fresh'

/** One deed's flat marks: the owner's strip along its outer edge and, when mortgaged, the grey and the paper. */
export function OwnerMark({ tile, color, mortgaged }: { tile: number; color?: string; mortgaged: boolean }) {
  const fresh = useFresh()
  const r = tileRect(tile)
  const c = tileCenter(tile)
  const w = r.corner ? CORNER : TILE_W
  const h = r.corner ? CORNER : TILE_D
  return (
    <div className="st-mark" style={{ left: c.x - w / 2, top: c.y - h / 2, width: w, height: h, transform: turned(r.rot) }}>
      {mortgaged && <MortgageMark />}
      <div className={cn('st-strip', fresh && 'st-in-strip')} style={{ backgroundColor: color }} />
    </div>
  )
}

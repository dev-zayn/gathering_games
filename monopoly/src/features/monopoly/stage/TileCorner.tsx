import { CORNER, tileRect } from './geometry'
import { turned } from './lib/css'
import { CornerGarage } from './CornerGarage'
import { CornerGo } from './CornerGo'
import { CornerGoToJail } from './CornerGoToJail'
import { CornerJail } from './CornerJail'

/** The four big corners, each its own little scene. */
export function TileCorner({ index }: { index: number }) {
  const r = tileRect(index)
  return (
    <div data-tile={index} className="st-corner" style={{ left: r.x, top: r.y, width: CORNER, height: CORNER, transform: turned(r.rot) }}>
      {index === 0 && <CornerGo />}
      {index === 10 && <CornerJail />}
      {index === 20 && <CornerGarage />}
      {index === 30 && <CornerGoToJail />}
    </div>
  )
}

import { TileFace } from './TileFace'
import { useFocusedTile } from './use-focused-tile'

/** The space the camera is on, alive, on its own layer over the still board. */
export function FocusedTile() {
  const tile = useFocusedTile()
  if (tile === null) return null
  return (
    <div className="st-focused">
      <div className="st-dense live">
        <TileFace key={tile} index={tile} />
      </div>
    </div>
  )
}

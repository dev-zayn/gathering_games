import { BOARD, GROUPS, HOTEL_LEVEL } from '@shared/data/board'
import { bbAt } from './lib/css'
import { seatedPlayers, tileToWorld } from './lib/spots'
import { useShown } from './shown-store'
import { useFocusedTile } from './use-focused-tile'

const OVER_NOTHING = 42
const OVER_HOUSES = 58
const OVER_HOTEL = 92

/**
 * A token stands over a space's painted name, so while one does and the camera is
 * on it, the name goes up on a sign behind it, above whatever is built there.
 */
export function FocusSign() {
  const tile = useFocusedTile()
  const shown = useShown()
  if (tile === null) return null
  const space = BOARD[tile]
  if (!space) return null
  const someone = seatedPlayers(shown).some((id) => shown.at[id] === tile)
  if (!someone) return null
  const level = shown.tiles[tile]?.level ?? 0
  const over = level === HOTEL_LEVEL ? OVER_HOTEL : level > 0 ? OVER_HOUSES : OVER_NOTHING
  const at = tileToWorld(tile, tile % 10 === 0 ? 70 : 40, 4)
  return (
    <div key={tile} className="st-bb st-bb-at" style={bbAt(at.x, at.y)}>
      <div className="st-sign-seat st-in-sign" style={{ bottom: over }}>
        <div className="st-sign-dense">
          <p dir="rtl" className="st-sign paper-face font-deed font-bold text-13">
            {space.kind === 'street' && <span className="st-sign-band" style={{ backgroundColor: GROUPS[space.group].color }} />}
            {space.name}
          </p>
        </div>
      </div>
    </div>
  )
}

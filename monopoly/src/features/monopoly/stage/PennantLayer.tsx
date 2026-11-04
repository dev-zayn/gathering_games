import { deedAt } from '@shared/data/board'
import { TOKENS } from '@shared/data/tokens'
import { TILE_D, TILE_W } from './geometry'
import { tileToWorld } from './lib/spots'
import { PennantBillboard } from './PennantBillboard'
import { useShown } from './shown-store'

const PLANT_U = TILE_W - 19
const PLANT_V = TILE_D - 13

/** Every owned deed's flag, in its owner's colour. */
export function PennantLayer() {
  const shown = useShown()
  return (
    <>
      {Object.entries(shown.tiles).map(([key, t]) => {
        const tile = Number(key)
        if (!deedAt(tile)) return null
        const token = shown.tokens[t.owner]
        if (!token) return null
        return <PennantBillboard key={key} at={tileToWorld(tile, PLANT_U, PLANT_V)} color={TOKENS[token].color} />
      })}
    </>
  )
}

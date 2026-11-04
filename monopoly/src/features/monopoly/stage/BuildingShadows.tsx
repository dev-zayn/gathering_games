import { HOTEL_LEVEL, streetAt } from '@shared/data/board'
import { BuildingShadow } from './BuildingShadow'
import { buildingSpots } from './lib/building-spots'
import { useShown } from './shown-store'

/** Every building's shadow. */
export function BuildingShadows() {
  const shown = useShown()
  return (
    <>
      {Object.entries(shown.tiles).flatMap(([key, t]) => {
        const tile = Number(key)
        if (!streetAt(tile) || t.level <= 0) return []
        return buildingSpots(tile, t.level).map((b) => <BuildingShadow key={`${key}:${b.key}`} at={b.at} big={t.level === HOTEL_LEVEL} />)
      })}
    </>
  )
}

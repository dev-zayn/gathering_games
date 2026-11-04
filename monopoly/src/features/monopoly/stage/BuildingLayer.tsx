import { AnimatePresence } from 'framer-motion'
import { HOTEL_LEVEL, streetAt } from '@shared/data/board'
import { TOKENS } from '@shared/data/tokens'
import { BuildingBillboard } from './BuildingBillboard'
import type { CameraRig } from './lib/camera-rig'
import { isLit, phaseOf } from './lib/daylight'
import { buildingSpots } from './lib/building-spots'
import { useShown } from './shown-store'

/** Houses and hotels, standing up to the viewer on their tiles' band edges. */
export function BuildingLayer({ camera }: { camera: CameraRig }) {
  const shown = useShown()
  const lit = isLit(phaseOf(shown.round))
  return (
    <AnimatePresence>
      {Object.entries(shown.tiles).flatMap(([key, t]) => {
        const tile = Number(key)
        if (!streetAt(tile) || t.level <= 0) return []
        const token = shown.tokens[t.owner]
        const color = token ? TOKENS[token].color : undefined
        return buildingSpots(tile, t.level).map((b) => (
          <BuildingBillboard key={`${key}:${b.key}`} kind={t.level === HOTEL_LEVEL ? 'hotel' : 'house'} at={b.at} color={color} lit={lit} camera={camera} />
        ))
      })}
    </AnimatePresence>
  )
}

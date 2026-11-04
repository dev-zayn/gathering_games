import { TabuLogo } from '@/features/monopoly/docs'
import { DeckStack } from './DeckStack'
import { RiverShimmer } from './RiverShimmer'
import { RiverMap } from './art/RiverMap'
import { VAULT } from './lib/center-spots'

/**
 * The board's middle, the map of two rivers, flat on one layer; only the water's
 * light and the boat move, each on a layer of its own. The bank and the palms
 * stand up with the billboards.
 */
export function BoardCenter() {
  return (
    <div className="st-center">
      <div className="st-center-thin">
        <RiverMap className="st-center-map" />
        <div className="st-center-rim" />
        <TabuLogo className="st-center-logo" />
        <DeckStack deck="chance" className="st-deck-chance" />
        <DeckStack deck="chest" className="st-deck-chest" />
        <div className="st-vault-shadow" style={{ left: VAULT.x - 140, top: VAULT.y - 140 }} />
      </div>
      <RiverShimmer />
    </div>
  )
}

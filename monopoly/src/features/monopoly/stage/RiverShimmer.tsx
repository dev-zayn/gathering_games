import { RiverGlints } from './art/RiverGlints'

/** The water's slow shimmer: two sheets of light, each one layer, sliding and fading out of step. */
export function RiverShimmer() {
  return (
    <>
      <RiverGlints className="st-shimmer st-shimmer-a" />
      <RiverGlints className="st-shimmer st-shimmer-b" offset={36} />
    </>
  )
}

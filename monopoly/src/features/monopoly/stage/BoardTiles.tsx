import type { RefObject } from 'react'
import { SPACES } from '@shared/data/board'
import { TileFace } from './TileFace'

const INDEXES = Array.from({ length: SPACES }, (_, i) => i)

/**
 * The frame and the forty spaces, flat in one subtree so they rasterise as one
 * layer, laid out at twice their size and scaled down so a close-up stays sharp.
 * Nothing in here animates: the focused space plays on its own layer above.
 */
export function BoardTiles({ ref }: { ref: RefObject<HTMLDivElement | null> }) {
  return (
    <div ref={ref} className="st-dense">
      <div className="st-frame">
        <div className="st-frame-inlay" />
      </div>
      <div className="st-ring-floor" />
      {INDEXES.map((i) => (
        <TileFace key={i} index={i} />
      ))}
    </div>
  )
}

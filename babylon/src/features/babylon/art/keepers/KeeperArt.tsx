import { cn } from '@/lib/utils'
import { Relief } from '../Relief'
import { GOLD } from '../tones'
import { DEEP_GOLD } from './layer'
import { KEEPER_LAYERS } from './figures'
import { KeeperTile } from './KeeperTile'
import type { KeeperId } from '@shared/run/types'

/** A gate's keeper: the beast in yellow-gold relief on a tile of lapis-glazed brick.
 *  `bare` leaves the tile out (the beast alone, for a big moment). */
export function KeeperArt({ id, bare = false, className }: { id: KeeperId; bare?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      {!bare && <KeeperTile />}
      {KEEPER_LAYERS[id].map(({ rim, edge, deep, ...figure }) => (
        <Relief key={figure.parts.join('')} figure={figure} tone={deep ? DEEP_GOLD : GOLD} rim={rim} edge={edge} />
      ))}
    </svg>
  )
}

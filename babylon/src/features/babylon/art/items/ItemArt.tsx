import { cn } from '@/lib/utils'
import { Amulet } from './Amulet'
import { OmenGlyph } from './OmenGlyph'
import { Tablet } from './Tablet'
import type { HandType, ItemId, OmenId } from '@shared/run/types'

const isOmen = (id: ItemId): id is OmenId => id.startsWith('omen:')

/** An item: a star tablet (`tablet:<hand>`, its constellation) or an omen (`omen:*`, a clay amulet). */
export function ItemArt({ id, className }: { id: ItemId; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      {isOmen(id) ? (
        <Amulet>
          <OmenGlyph id={id} />
        </Amulet>
      ) : (
        <Tablet hand={id.slice('tablet:'.length) as HandType} />
      )}
    </svg>
  )
}

import { cn } from '@/lib/utils'
import type { Point } from './lib/spots'
import { useFresh } from './use-fresh'

/** The soft blob under a building, flat with the board: no layer of its own at rest. */
export function BuildingShadow({ at, big }: { at: Point; big: boolean }) {
  const fresh = useFresh()
  return <div className={cn('st-blob', big && 'st-blob-big', fresh && 'st-in-blob')} style={{ left: at.x, top: at.y }} />
}

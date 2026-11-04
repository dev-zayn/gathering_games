import { cn } from '@/lib/utils'
import { phaseOf } from './lib/daylight'
import { useShown } from './shown-store'

/** The room goes dark at night, under the board: a flat colour over the table alone. */
export function RoomNight() {
  const night = phaseOf(useShown().round) === 'night'
  return <div className={cn('st-room-night', night && 'st-wash-on')} />
}

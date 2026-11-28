import { RoomScreen } from '@/features/room/components/RoomScreen'
import { useDoorGame } from '../door-store'
import { Reflex } from './Reflex'
import { Solo } from './Solo'

/** The room's game, or what the front door opened: the one-phone duel, or the run alone. */
export function App() {
  const game = useDoorGame()
  if (game === 'duel') return <Reflex />
  if (game === 'solo') return <Solo />
  return <RoomScreen game="reflex" />
}

import { SpotRules } from '@/features/spot-it/components/SpotRules'
import { SprintDoor } from '@/features/sprint/components/SprintDoor'

/**
 * The game's own part of its front door: ضد الساعة for one on this phone
 * (`onSolo` puts the run in the door's place), then how it is played. The
 * room's mini-game is picked in the room.
 */
export function GameDoor({ onSolo }: { onSolo: () => void }) {
  return (
    <>
      <SprintDoor onStart={onSolo} />
      <SpotRules />
    </>
  )
}

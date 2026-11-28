import { Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'

/** In a tournament's match room, at the table's top: the tournament over the game. */
export function MatchKey() {
  return (
    <Button
      variant="ink"
      size="sm"
      className="rounded-full"
      onClick={() => {
        realtime.openTournament()
      }}
    >
      <Trophy />
      البطولة
    </Button>
  )
}

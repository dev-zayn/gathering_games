import { Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'

/** In a tournament's match room, on the bar: the tournament over the game. Round, so a full bar still fits a small phone. */
export function MatchKey() {
  return (
    <Button
      variant="stage"
      size="icon"
      aria-label="البطولة"
      onClick={() => {
        realtime.openTournament()
      }}
    >
      <Trophy />
    </Button>
  )
}

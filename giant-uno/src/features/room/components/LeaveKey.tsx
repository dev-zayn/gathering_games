import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { askToLeave } from '@/lib/miniapp'

/** The game's own way out while the app's bar is hidden: an iPhone has no back key. `onLeave` replaces the app's question (a game against the computer). */
export function LeaveKey({ onLeave }: { onLeave?: () => void }) {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="اطلع من اللعبة"
      className="-my-2 -me-2 ms-auto"
      onClick={onLeave ?? (() => void askToLeave())}
    >
      <X />
    </Button>
  )
}

import { BookOpen } from 'lucide-react'
import { m } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { RISE } from './door-motion'

/** The door's top edge: a hello for the signed-in player, and the round key for the rules. */
export function DoorBar({ name, onRules }: { name: string | null; onRules: () => void }) {
  return (
    <header className="flex min-h-14 items-center gap-2 pt-safe-2">
      {name && (
        <m.span variants={RISE} className="max-w-56 truncate rounded-full border-2 border-ink bg-paper px-3 pt-0.5 font-display text-17 leading-snug text-ink shadow-paper">
          {`هلا ${name} 👋`}
        </m.span>
      )}
      <m.span variants={RISE} className="ms-auto">
        <Button variant="night" size="icon" aria-label="شلون نلعب" onClick={onRules}>
          <BookOpen />
        </Button>
      </m.span>
    </header>
  )
}

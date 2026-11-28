import { BookOpen } from 'lucide-react'
import { m } from 'framer-motion'
import { Marquee } from '@/components/game/Marquee'
import { PixelTag } from '@/components/game/PixelTag'
import { Button } from '@/components/ui/button'
import { RISE } from './door-motion'

/** The door's marquee: who is playing, and the key for the rules. */
export function DoorBar({ name, onRules }: { name: string | null; onRules: () => void }) {
  return (
    <Marquee>
      <m.span variants={RISE} className="flex min-w-0 flex-col">
        <PixelTag className="text-coin">{name ? 'PLAYER 1' : 'INSERT COIN'}</PixelTag>
        {name && <span className="truncate font-display text-15 font-bold">{`هلا ${name}`}</span>}
      </m.span>
      <m.span variants={RISE} className="ms-auto">
        <Button variant="outline" size="icon" aria-label="شلون نلعب" onClick={onRules}>
          <BookOpen />
        </Button>
      </m.span>
    </Marquee>
  )
}

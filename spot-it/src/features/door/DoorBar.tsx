import { BookOpen } from 'lucide-react'
import { m } from 'framer-motion'
import { Awning } from '@/components/souq/Awning'
import { Tag } from '@/components/souq/Tag'
import { Button } from '@/components/ui/button'
import { RISE } from './door-motion'

/** The door's awning: who is playing, and the round key for the rules. */
export function DoorBar({ name, onRules }: { name: string | null; onRules: () => void }) {
  return (
    <Awning>
      <m.span variants={RISE} className="flex min-w-0">
        {name ? <Tag tone="turmeric" className="max-w-56 truncate">{`هلا ${name}`}</Tag> : <span />}
      </m.span>
      <m.span variants={RISE} className="ms-auto">
        <Button variant="cream" size="icon" aria-label="شلون نلعب" className="rounded-full" onClick={onRules}>
          <BookOpen />
        </Button>
      </m.span>
    </Awning>
  )
}

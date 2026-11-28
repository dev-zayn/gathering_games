import { m } from 'framer-motion'
import { BookOpen, Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { usePersisted } from '@/lib/persisted-store'
import { setSoundOn, soundStore } from '@/lib/sound'
import { Istikan } from '../art'
import { RISE } from './door-motion'

/** The door's top edge: hello to this player over an istikan, and two round keys: the rules and the sound. */
export function DoorBar({ name, onRules }: { name: string | null; onRules: () => void }) {
  const on = usePersisted(soundStore)
  return (
    <m.div variants={RISE} className="flex min-h-12 items-center gap-2">
      {name && (
        <p className="flex min-w-0 items-center gap-1 rounded-full border-[2.5px] border-ink bg-paper py-0.5 ps-1 pe-3.5 shadow-sticker-sm">
          <Istikan className="size-7 shrink-0" />
          <span className="truncate font-display text-15 text-ink">{`هلا ${name}`}</span>
        </p>
      )}
      <span className="flex-1" />
      <Button variant="paper" size="icon" aria-label="شلون نلعب" className="rounded-full" onClick={onRules}>
        <BookOpen />
      </Button>
      <Button
        variant="paper"
        size="icon"
        aria-label="أصوات اللعبة"
        aria-pressed={on}
        className="rounded-full"
        onClick={() => {
          setSoundOn(!on)
        }}
      >
        {on ? <Volume2 /> : <VolumeX />}
      </Button>
    </m.div>
  )
}

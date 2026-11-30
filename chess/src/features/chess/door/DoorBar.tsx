import { useState } from 'react'
import { m } from 'framer-motion'
import { BookOpen, Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { setSoundOn, soundOn } from '@/lib/sound'
import { PieceArt } from '../art/pieces'
import { RISE } from './door-motion'

const ROUND = 'size-11 rounded-full border-2 border-gold-deep wood-face text-gold-lit shadow-key active:translate-y-0.5 active:shadow-key-pressed'

/** The door's top edge: hello to this player with a pawn, and two round keys: the rules and the sound. */
export function DoorBar({ name, onRules }: { name: string | null; onRules: () => void }) {
  const [on, setOn] = useState(soundOn)
  return (
    <m.div variants={RISE} className="flex min-h-12 items-center gap-2">
      {name && (
        <p className="flex min-w-0 items-center gap-1.5 rounded-full border border-hairline-strong wood-face py-1 ps-1 pe-3.5 shadow-slab">
          <PieceArt type="p" color="w" className="size-7 shrink-0" />
          <span className="truncate text-14 font-semibold text-ink">{`هلا ${name}`}</span>
        </p>
      )}
      <span className="flex-1" />
      <Button variant="outline" size="icon" aria-label="القواعد" className={ROUND} onClick={onRules}>
        <BookOpen />
      </Button>
      <Button
        variant="outline"
        size="icon"
        aria-label="الصوت"
        aria-pressed={on}
        className={ROUND}
        onClick={() => {
          setSoundOn(!on)
          setOn(!on)
        }}
      >
        {on ? <Volume2 /> : <VolumeX />}
      </Button>
    </m.div>
  )
}

import { BookOpen, DoorOpen, Flag, Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { askToLeave } from '@/lib/miniapp'
import { usePersisted } from '@/lib/persisted-store'
import { realtime } from '@/lib/realtime/connection'
import { setSoundOn, soundStore } from '@/lib/sound'
import { openSheet } from './sheets-store'
import { PaperSheet } from './PaperSheet'

/** «أكثر»: the rules, the game's own sounds, and the ways out (the host's ends the round for everyone). */
export function MoreSheet({ isHost }: { isHost: boolean }) {
  const on = usePersisted(soundStore)
  return (
    <PaperSheet title="أكثر" description="القواعد، الصوت، والطلعة">
      <div className="flex flex-col gap-2.5 pb-2">
        <Button variant="paper" size="lg" className="justify-start" onClick={() => { openSheet('rules') }}>
          <BookOpen />
          شلون نلعب
        </Button>
        <Button variant="paper" size="lg" className="justify-start" aria-pressed={on} onClick={() => { setSoundOn(!on) }}>
          {on ? <Volume2 /> : <VolumeX />}
          {on ? 'أصوات اللعبة: شغّالة' : 'أصوات اللعبة: مطفية'}
        </Button>
        {isHost && (
          <Button variant="pome" size="lg" className="justify-start" onClick={() => void realtime.askToFinish()}>
            <Flag />
            أنهي الجولة للكل
          </Button>
        )}
        <Button variant="paper" size="lg" className="justify-start" onClick={() => void askToLeave()}>
          <DoorOpen />
          اطلع من اللعبة
        </Button>
      </div>
    </PaperSheet>
  )
}

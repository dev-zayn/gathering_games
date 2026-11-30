import { useState, type ComponentType, type ReactNode } from 'react'
import { BookOpen, DoorOpen, Grid3x3, Trophy, Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { askToLeave } from '@/lib/miniapp'
import { realtime, useRealtime } from '@/lib/realtime/connection'
import { setSoundOn, soundOn } from '@/lib/sound'
import { cn } from '@/lib/utils'
import { patchPrefs, usePrefs } from '../board/prefs-store'
import { sheets } from './sheets-store'
import { SlabSheet } from './SlabSheet'

function Row({ icon: Icon, children, onClick, danger }: { icon: ComponentType<{ className?: string }>; children: ReactNode; onClick: () => void; danger?: boolean }) {
  return (
    <Button
      variant="ghost"
      onClick={onClick}
      className={cn('h-13 w-full justify-start gap-3 rounded-none border-b border-paper-soft/25 px-4 font-deed text-17 font-bold text-paper-ink last:border-b-0 hover:bg-paper-deep/60', danger && 'text-crimson')}
    >
      <Icon className="size-5" />
      {children}
    </Button>
  )
}

/** The rest behind the menu key: rules, sound, the board's letters, the way out. */
export function MoreSheet({ isHost }: { isHost: boolean }) {
  const [on, setOn] = useState(soundOn)
  const { coords } = usePrefs()
  const { solo } = useRealtime()
  return (
    <SlabSheet title="أكثر" onClose={sheets.close}>
      <div className="flex flex-col">
        <Row icon={BookOpen} onClick={() => { sheets.open({ kind: 'rules' }) }}>
          القواعد
        </Row>
        <Row
          icon={on ? Volume2 : VolumeX}
          onClick={() => {
            setSoundOn(!on)
            setOn(!on)
          }}
        >
          {on ? 'الصوت شغّال' : 'الصوت طافي'}
        </Row>
        <Row icon={Grid3x3} onClick={() => { patchPrefs({ coords: !coords }) }}>
          {coords ? 'شيل الحروف من اللوحة' : 'رجّع الحروف عاللوحة'}
        </Row>
        <Row icon={DoorOpen} onClick={() => void (solo ? realtime.askToFinish() : askToLeave())}>
          {solo ? 'اطلع وكمّلها بعدين' : 'اطلع من اللعبة'}
        </Row>
        {isHost && !solo && (
          <Row icon={Trophy} danger onClick={() => void realtime.askToFinish()}>
            إنهاء الجولة
          </Row>
        )}
      </div>
    </SlabSheet>
  )
}

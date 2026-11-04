import { useState, type ComponentType, type ReactNode } from 'react'
import { BookOpen, DoorOpen, Flag, Trophy, Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ask, askToLeave } from '@/lib/miniapp'
import { realtime, useRealtime } from '@/lib/realtime/connection'
import { setSoundOn, soundOn } from '@/lib/sound'
import { cn } from '@/lib/utils'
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

async function resign() {
  const sure = await ask({ title: 'تنسحب؟', body: 'كل أملاكك ترجع للبنك، وتطلع من اللعبة.', confirmText: 'أنسحب', cancelText: 'أكمل' })
  if (sure) {
    realtime.act({ type: 'resign' })
    sheets.close()
  }
}

/** The rest behind ⋮: rules, sound, the way out. */
export function MoreSheet({ isHost, canResign }: { isHost: boolean; canResign: boolean }) {
  const [on, setOn] = useState(soundOn)
  const { solo } = useRealtime()
  return (
    <SlabSheet title="أكثر" onClose={sheets.close}>
      <div className="flex flex-col">
        <Row
          icon={BookOpen}
          onClick={() => {
            sheets.open({ kind: 'rules' })
          }}
        >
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
        <Row icon={DoorOpen} onClick={() => void (solo ? realtime.askToFinish() : askToLeave())}>
          {solo ? 'اطلع وكمّلها بعدين' : 'اطلع من اللعبة'}
        </Row>
        {canResign && (
          <Row icon={Flag} danger onClick={() => void resign()}>
            انسحب
          </Row>
        )}
        {isHost && !solo && (
          <Row icon={Trophy} danger onClick={() => void realtime.askToFinish()}>
            إنهاء الجولة
          </Row>
        )}
      </div>
    </SlabSheet>
  )
}

import { useState, type ComponentType, type ReactNode } from 'react'
import { BookOpen, DoorOpen, Flag, ShieldAlert, Trophy, Volume2, VolumeX } from 'lucide-react'
import type { FleetView } from '@shared/protocol'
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
      className={cn('h-13 w-full justify-start gap-3 rounded-none border-b border-paper-soft/25 px-4 font-deed text-17 font-bold text-paper-ink last:border-b-0 hover:bg-paper-deep/60', danger && 'text-crimson-deep')}
    >
      <Icon className="size-5" />
      {children}
    </Button>
  )
}

/** The rest behind the menu key: the rules, the sound, a claim or a surrender, the way out. */
export function MoreSheet({ view, isHost }: { view: FleetView; isHost: boolean }) {
  const [on, setOn] = useState(soundOn)
  const { solo } = useRealtime()
  const surrender = async () => {
    const yes = await ask({ title: 'تستسلم؟', body: 'تنتهي المعركة ويفوز خصمك.', confirmText: 'أستسلم', cancelText: 'أواصل' })
    if (yes) realtime.act({ type: 'resign' })
    sheets.close()
  }
  return (
    <SlabSheet title="المزيد" onClose={sheets.close}>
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
          {on ? 'الصوت يعمل' : 'الصوت مطفأ'}
        </Row>
        {view.can.claim && (
          <Row icon={ShieldAlert} onClick={() => { realtime.act({ type: 'claim' }); sheets.close() }}>
            غاب الخصم: احسم المعركة لصالحك
          </Row>
        )}
        {view.can.resign && (
          <Row icon={Flag} danger onClick={() => void surrender()}>
            استسلام
          </Row>
        )}
        <Row icon={DoorOpen} onClick={() => void (solo ? realtime.askToFinish() : askToLeave())}>
          {solo ? 'اخرج وأكملها لاحقًا' : 'الخروج من اللعبة'}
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
